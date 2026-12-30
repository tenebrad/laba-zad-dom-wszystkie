// Wspólny rysunek miasteczka i zatoki. Kolory pochodzą z Landing.module.css.
function House({ x, y, w, paint }: { x: number; y: number; w: number; paint: string }) {
  return <g transform={`translate(${x} ${y}) scale(${w/48})`}>
    <path fill={paint} d="M0 0h48v70H0z"/>
    <path fill="var(--brick)" d="M48 0l17 6v64H48z"/>
    <path fill="var(--roof)" d="M-4 1l11-12h43L70 7 47 1z"/>
    <path fill="var(--brick)" d="M-4 1h53v3H-4z"/>
    <path fill="var(--pine)" d="M8 11h7v13H8zm22 0h7v13h-7zM8 35h7v14H8zm22 0h7v14h-7z"/>
    <path stroke="var(--cream)" strokeWidth="2" d="M6 24h11m11 0h11M6 49h11m11 0h11"/>
  </g>;
}

export default function Coast() {
  return <svg aria-hidden="true" viewBox="0 0 1440 530" preserveAspectRatio="none" width="100%" height="100%">
    <defs>
      <linearGradient id="bay" x2="0" y2="1">
        <stop stopColor="var(--deep)"/><stop offset=".47" stopColor="var(--aqua)"/><stop offset="1" stopColor="var(--foam)"/>
      </linearGradient>
      <g id="boat">
        <path stroke="var(--ink)" strokeWidth="2" d="M0 0v-108"/>
        <path fill="var(--white)" d="M-4-103Q-42-50-47-10L-4-7zM4-87L37-9H4z"/>
        <path fill="var(--cream)" d="M-4-103Q-42-50-47-10Q-28-50-4-103"/>
        <path fill="var(--coral)" d="M0-108l-18 4 18 5z"/>
        <path fill="var(--ink)" d="M-53-4h97L31 7h-70z"/>
        <path fill="var(--white)" d="M-63 7l124 1-86 3zM-22 16l53-1-47 4z"/>
      </g>
      <path id="tree" fill="var(--pine)" d="M0 0Q-16-5-3-88Q0-105 4-87Q17-2 0 0"/>
      <path id="bird" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" d="M0 0q12-1 19 10Q25-2 40-4"/>
    </defs>
    <circle cx="1270" cy="147" r="115" fill="var(--sun)"/>
    <path fill="var(--white)" opacity=".74" d="M1060 171q15-18 43-16 20-40 61-16 42-1 53 22l87 10zM1360 71q23-25 43-17 16-31 50-28v47zM533 222q16-14 40-11 20-36 56-13 30-4 44 14l70 10z"/>
    <use href="#bird" transform="translate(720 112) rotate(-12) scale(.8)"/>
    <use href="#bird" transform="translate(762 135) scale(.5)"/>
    <use href="#bird" transform="translate(690 149) scale(.42)"/>
    <path fill="var(--mist)" d="M0 242Q65 230 148 289L254 324 510 324 659 289 691 290 770 260 799 263 871 242 915 252 1003 214 1052 222 1180 171 1440 240V373H0z"/>
    <path fill="var(--hill)" d="M667 342l83-24 43-2 69-37 33 4 82-33 36 10 92-41 153 94v46z"/>
    <path fill="var(--deep)" d="M0 268l57 16 71 32 101 26H0zM807 343l122-37 41-3 116-42 96-3v91z"/>
    <path fill="url(#bay)" d="M0 341H1440V530H0z"/>
    {Array.from({length: 65}, (_,i) => <path key={i} fill="var(--white)" opacity={i%3===0 ? .8 : .36}
      d={`M${i*337%1440} ${346+i*i*17%179}l${13+i*29%95} 1-50 ${1+i%3}z`}/>)}
    <path fill="var(--lagoon)" d="M893 372Q1130 385 1242 452L1440 466V321z"/>
    <path fill="var(--pine)" d="M892 372l31-31 74-27 21-31 100-42 105-18 121-69 96-44v309l-304-12-88-31z"/>
    <path fill="var(--rock)" d="M951 364l60-40 110-15 115-87 204-36v239l-203 5-153-59z"/>
    <path fill="var(--sand)" d="M1009 330l12 29 13-27 14 42 17-44 62 37 33 41 94 13-14-73 77 17 89 45 34-168z"/>
    <use href="#tree" x="1301" y="185"/><use href="#tree" x="1324" y="204"/>
    <use href="#tree" x="1410" y="141"/><use href="#tree" x="1386" y="160"/>
    <use href="#tree" x="1142" y="284"/><use href="#tree" x="1159" y="279"/>
    <g fill="var(--cream)">
      <path d="M1224 246V126h35v120z"/><path fill="var(--roof)" d="M1219 127l22-48 23 48z"/>
      <path fill="var(--pine)" d="M1234 164v-19a7 7 0 0 1 14 0v19z"/>
      <path d="M1171 253v-49h64v49z"/><path fill="var(--deep)" d="M1171 204a32 32 0 0 1 64 0z"/>
      <path fill="var(--aqua)" d="M1171 204q4-30 32-32-14 6-14 32z"/>
    </g>
    {[[1350,149,55],[1400,175,63],[1263,192,48],[1308,209,59],[1368,235,71],[1150,260,41],[1191,237,50],[1244,253,66],[1300,281,55],[1043,303,32],[1077,284,44],[1120,304,54],[1186,312,51],[1236,333,45]].map(([x,y,w],i)=>
      <House key={x} x={x} y={y} w={w} paint={["var(--cream)","var(--apricot)","var(--gold)","var(--white)"][i%4]}/>)}
    <path fill="var(--pine)" d="M920 374q23-33 63-24 20-22 48-7l53 25 43-8 43 23q18-36 50-7 10-25 38-20l35-39q24-29 50-8 17-57 63-40l34-29v220l-166-16-65-43-91-12-54-14z"/>
    <path fill="var(--leaf)" d="M1220 398q18-41 55-25 37-54 76-28 57-70 89-58v142z"/>
    <path fill="var(--white)" d="M884 375l192 1 29 13 112 11-95-5-52-16z"/>
    <use href="#boat" transform="translate(754 425) scale(.92)"/>
    <use href="#boat" transform="translate(505 372) scale(.34)"/>
    <path fill="var(--foam)" d="M0 362Q441 403 630 530H0z"/>
    <path fill="var(--white)" d="M0 367Q430 405 578 530H0z"/>
    <path fill="var(--sand)" d="M0 368Q430 411 554 530H0z"/>
    <g transform="translate(208 400) rotate(-12)">
      <path stroke="var(--brick)" strokeWidth="6" d="M0-22v165"/>
      <path fill="var(--cream)" d="M-160 45Q0-92 160 45z"/>
      <path fill="var(--coral)" d="M-160 45Q-79-24 0-23Q-50-16-95 45zM-36 45Q-23-18 0-23Q23-18 36 45zM95 45Q50-16 0-23Q79-24 160 45z"/>
    </g>
    <path fill="var(--pine)" d="M0 530V364q64 30 81 110-5-35 22-68 23 48 6 94 37-54 105-44-44 21-55 56 52-28 108 18zM1440 530V344q-68 20-90 104-55-41-119-10 62 4 84 46-80-46-135 9-79-28-159 37z"/>
    <path fill="var(--leaf)" d="M0 530v-88q23 2 65 67 6-32 89-30l-53 51zM1440 530v-93q-61 8-89 70-41-38-106-21l41 44z"/>
  </svg>;
}
