import { call } from "./call.mjs";

// Zdarzenie testowe: fikcyjna opinia klienta.
const event = {
  event_id: "demo-plan-101",
  type: "nowa_opinia",
  data: {
    klient: "Irena Sowa",
    ocena: 2,
    tresc: "W planie wyjazdu do Rzymu brakuje dojazdu z lotniska. Wylot jutro.",
  },
};

await call({
  baseUrl: "http://127.0.0.1:3001",
  path: "/api/webhook",
  secretName: "WEBHOOK_SECRET",
  method: "POST",
  body: event,
});
