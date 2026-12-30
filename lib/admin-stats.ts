import "server-only";
import { isAdmin, isBanned } from "@/lib/admin";
import { tokenCost } from "@/lib/admin-prices";
import { blockedAttempts } from "@/lib/security-events";
import { supabaseAdmin } from "@/lib/supabase";
import { panelUsage, warsawMidnight } from "@/lib/usage";

const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" });
const key = (iso: string) => calendar.format(new Date(iso));

export function reportPeriod(length: 7 | 30, now = new Date()) {
  const dates = Array.from({ length }, (_, i) => warsawMidnight(now, i + 1 - length));
  return {
    start: dates[0], end: warsawMidnight(now, 1),
    days: dates.map(date => calendar.format(date)),
  };
}

async function accounts() {
  const users = new Map<string, { id: string; email: string; created: string; last: string | null; blocked: boolean; protectedAccount: boolean }>();
  for (let page = 1; ; page++) {
    const { data, error } = await supabaseAdmin().auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    for (const user of data.users) {
      const email = user.email ?? "";
      users.set(user.id, { id: user.id, email, created: user.created_at, last: user.last_sign_in_at ?? null,
        blocked: isBanned(user), protectedAccount: isAdmin({ email }) });
    }
    if (!data.nextPage && data.users.length < 200) break;
  }
  return [...users.values()];
}

type Counts = { daily: Record<string, number>; accounts: Record<string, number> };
async function conversationCounts(start: Date, end: Date): Promise<Counts | null> {
  const { data, error } = await supabaseAdmin().rpc("admin_conversation_counts", {
    period_start: start.toISOString(), period_end: end.toISOString(),
  });
  return error || !data?.daily || !data?.accounts ? null : data;
}

type Usage = Omit<Awaited<ReturnType<typeof panelUsage>>[number], "user_email">[];
export function summarize(days: string[], users: { created: string }[], usage: Usage, counts: Counts | null) {
  const points = days.map(date => ({
    date, users: 0, conversations: counts ? counts.daily[date] ?? 0 : null,
    tokens: 0, input: 0, output: 0, unpriced: 0, priced: 0, cost: 0 as number | null,
  }));
  const byDay = new Map(points.map(day => [day.date, day]));
  for (const user of users) {
    const day = byDay.get(key(user.created));
    if (day) day.users++;
  }
  for (const row of usage) {
    const day = byDay.get(key(row.created_at));
    if (!day) continue;
    day.input += row.input_tokens;
    day.output += row.output_tokens;
    day.tokens += row.input_tokens + row.output_tokens;
    const cost = tokenCost(row.model, row.input_tokens, row.output_tokens);
    if (cost === null) day.unpriced++;
    else {
      day.priced++;
      day.cost = (day.cost ?? 0) + cost;
    }
  }
  for (const day of points) {
    if (day.unpriced && !day.priced) day.cost = null;
  }
  return {
    points,
    totals: {
      users: points.reduce((n, d) => n + d.users, 0),
      conversations: counts ? points.reduce((n, d) => n + (d.conversations ?? 0), 0) : null,
      tokens: points.reduce((n, d) => n + d.tokens, 0),
      input: points.reduce((n,d) => n + d.input, 0),
      output: points.reduce((n,d) => n + d.output, 0),
      unpriced: points.reduce((n,d) => n + d.unpriced, 0),
      cost: points.some(d => d.priced > 0) ? points.reduce((n,d) => n + (d.cost ?? 0), 0) : null,
    },
  };
}

export async function dashboardStats(length: 7 | 30) {
  const { start, end, days } = reportPeriod(length);
  const [users, usage, counts] = await Promise.all([accounts(), panelUsage(start,end), conversationCounts(start,end)]);
  return summarize(days, users, usage, counts);
}

export async function userStats(actorId: string) {
  const { start, end, days } = reportPeriod(7);
  const [users, usage, counts, attempts] = await Promise.all([
    accounts(), panelUsage(start,end), conversationCounts(start,end), blockedAttempts(),
  ]);
  const tokens = new Map<string, { today: number; week: number }>();
  for (const row of usage) {
    const stats = tokens.get(row.user_id) ?? { today: 0, week: 0 };
    const amount = row.input_tokens + row.output_tokens;
    stats.week += amount;
    if (key(row.created_at) === days[6]) stats.today += amount;
    tokens.set(row.user_id, stats);
  }
  return {
    missingCounts: !counts,
    rows: users.map(user => ({
      ...user, protectedAccount: user.protectedAccount || user.id === actorId,
      conversations: counts ? counts.accounts[user.id] ?? 0 : null,
      attempts: attempts.get(user.id) ?? 0, today: tokens.get(user.id)?.today ?? 0, week: tokens.get(user.id)?.week ?? 0,
    })),
  };
}
