import type { PlaceId } from "@/lib/miejsca";

// Kwadratowe ikony miast rysowane wektorowo.
// Kolory każdego miasta (dzień i wieczór) są w app/globals.css.

// Siatka okien, które wieczorem się zapalają.
function windows(x: number, y: number, columns: number, rows: number, step = 11) {
  let d = "";
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      // Co któreś okno zostaje ciemne, żeby budynek wyglądał naturalnie.
      if ((row * 5 + column * 3 + x) % 7 < 2) continue;
      d += `M${x + column * step} ${y + row * 13}h5v7h-5Z`;
    }
  }
  return d;
}

// Rząd łuków Koloseum.
function arches(from: number, to: number, y: number, height: number) {
  let d = "";
  for (let x = from; x + 14 <= to; x += 22) d += `M${x} ${y + height}V${y + 7}a7 7 0 0 1 14 0V${y + height}Z`;
  return d;
}

function dots(points: [number, number, number][], className: string) {
  return points.map(([x, y, r]) => <circle key={`${x}-${y}`} className={className} cx={x} cy={y} r={r} />);
}

function Tokio() {
  const roofs = [0, 1, 2, 3, 4].map((level) => ({ y: 222 - level * 25, half: 46 - level * 5 }));
  return (
    <>
      <path className="far" d="M20 252L150 118Q160 110 170 118L310 252Z" />
      <path className="white" d="M124 145L150 118Q160 110 170 118L198 145L184 141L172 152L160 141L146 152L136 141Z" />
      {roofs.map(({ y, half }) => (
        <g key={y}>
          <rect className="wall" x={128 - half * 0.6} y={y} width={half * 1.2} height="28" />
          <rect className="lit" x={128 - half * 0.35} y={y + 8} width={half * 0.7} height="9" />
          <path className="roof" d={`M${128 - half} ${y + 3}Q${128 - half * 0.6} ${y} ${128 - half * 0.5} ${y - 11}H${128 + half * 0.5}Q${128 + half * 0.6} ${y} ${128 + half} ${y + 3}Z`} />
        </g>
      ))}
      <path className="roof" d="M126 112L128 84L130 112Z" />
      <path className="landmark" d="M224 252L247 128L250 66H252L253 38L254 66H256L259 128L282 252H269Q253 196 237 252Z" />
      <path className="white" d="M244 142H262L264 152H242ZM236 188H270L272 198H234Z" />
      <rect className="roof" x="241" y="160" width="24" height="11" rx="2" />
      <rect className="lit" x="243" y="163" width="20" height="4" />
      {dots([[40, 232, 30], [74, 244, 24], [14, 246, 28], [318, 240, 26], [350, 228, 34], [388, 240, 30]], "bloom")}
      {dots([[52, 222, 13], [24, 236, 11], [342, 216, 14], [376, 228, 12]], "bloom-light")}
      {dots([[70, 96, 3.5], [98, 150, 3], [178, 74, 3.5], [196, 178, 3], [300, 120, 3.5], [330, 170, 3], [292, 200, 3], [214, 118, 2.5], [96, 196, 3]], "bloom")}
    </>
  );
}

function Rzym() {
  return (
    <>
      <circle className="sun" cx="282" cy="92" r="30" />
      <path className="far" d="M0 252V206Q60 180 120 200T250 196T400 204V252Z" />
      <path className="landmark" d="M78 252V158Q78 142 96 142H222Q236 142 238 152L246 176H268L276 200H326V252Z" />
      <path className="wall" d={arches(86, 236, 152, 21) + arches(86, 262, 182, 21) + arches(86, 326, 214, 38)} />
      <path className="lit" d={arches(86, 326, 230, 22)} />
      <path className="roof" d="M78 176H246V179H78ZM78 207H290V210H78Z" />
      {[36, 364].map((x) => (
        <g key={x}>
          <path className="trunk" d={`M${x - 3} 252L${x - 1} 170H${x + 2}L${x + 4} 252Z`} />
          <path className="bloom" d={`M${x - 38} 176Q${x - 34} 148 ${x} 146T${x + 38} 176Q${x} 186 ${x - 38} 176Z`} />
        </g>
      ))}
    </>
  );
}

function NowyJork() {
  return (
    <>
      <path className="far" d="M0 252V170H30V142H66V178H92V120H124V252ZM274 252V134H306V104H338V160H366V136H400V252Z" />
      <path className="wall" d="M34 252V182H78V252ZM92 252V156H146V252ZM252 252V166H304V252ZM318 252V186H372V252Z" />
      <g transform="translate(36 0)">
        <path className="landmark" d="M164 252V136H172V108H181V84H190V66H196L199 28H201L204 66H210V84H219V108H228V136H236V252Z" />
        <path className="lit" d={windows(173, 142, 6, 7) + windows(186, 92, 3, 3)} />
      </g>
      <path className="lit" d={windows(98, 164, 4, 5) + windows(281, 174, 2, 4) + windows(325, 194, 4, 2) + windows(41, 190, 3, 2)} />
      {dots([[16, 238, 26], [54, 246, 22], [92, 242, 20], [306, 244, 22], [346, 238, 26], [386, 244, 24]], "bloom")}
      {dots([[34, 232, 14], [118, 248, 14], [284, 248, 13], [366, 230, 14]], "bloom-light")}
      {dots([[60, 104, 3.5], [140, 88, 3], [156, 190, 3], [244, 120, 3.5], [262, 72, 3], [150, 134, 3], [242, 204, 3]], "bloom")}
    </>
  );
}

function Paryz() {
  return (
    <>
      <path className="wall" d="M8 252V196H128V252ZM276 252V190H396V252Z" />
      <path className="roof" d="M8 196L18 170H118L128 196ZM276 190L286 164H386L396 190Z" />
      <path className="white" d="M18 170H118L121 177Q100 172 84 178T50 176T15 178ZM286 164H386L389 171Q366 166 350 172T316 170T283 172Z" />
      <path className="lit" d={windows(18, 206, 10, 3) + windows(286, 200, 10, 3)} />
      <path className="landmark" d="M138 252Q184 188 192 92L198 42L200 22L202 42L208 92Q216 188 262 252H234Q200 200 166 252Z" />
      <path className="landmark" d="M168 186H232V195H168ZM182 138H218V145H182ZM192 88H208V93H192Z" />
      <path className="white" d="M168 183H232V187H168ZM182 135H218V139H182Z" />
      {dots([[30, 90, 3.5], [66, 130, 3], [104, 74, 3.5], [134, 118, 3], [150, 172, 3], [162, 60, 3], [240, 70, 3.5], [262, 126, 3], [250, 164, 3], [300, 88, 3.5], [340, 124, 3], [372, 76, 3.5]], "white")}
    </>
  );
}

function Amsterdam() {
  return (
    <>
      <path className="wall" d="M76 252V150H86V138H96V126H124V138H134V150H144V252Z" />
      <path className="landmark" d="M148 252V130Q150 112 170 108Q176 88 190 84H210Q224 88 230 108Q250 112 252 130V252Z" />
      <path className="roof" d="M256 252V146L290 104L324 146V252Z" />
      <path className="white" d="M148 130H252V135H148ZM76 150H144V154H76ZM256 146H324V150H256ZM190 80H210V85H190Z" />
      <path className="lit" d="M88 166h16v22h-16ZM116 166h16v22h-16ZM88 200h16v22h-16ZM116 200h16v22h-16ZM162 148h18v24h-18ZM191 148h18v24h-18ZM220 148h18v24h-18ZM162 186h18v24h-18ZM191 186h18v24h-18ZM220 186h18v24h-18ZM190 102h20v18h-20ZM268 162h16v22h-16ZM296 162h16v22h-16ZM268 198h16v22h-16ZM296 198h16v22h-16Z" />
      {[82, 114, 146, 178, 210, 242, 274, 306].map((x, index) => (
        <g key={x}>
          <path className="trunk" d={`M${x - 1.5} 268V244H${x + 1.5}V268Z`} />
          <path
            className={index % 2 ? "bloom-light" : "bloom"}
            d={`M${x - 9} 230L${x - 4} 236L${x} 228L${x + 4} 236L${x + 9} 230Q${x + 10} 250 ${x} 250T${x - 9} 230Z`}
          />
        </g>
      ))}
    </>
  );
}

function Stambul() {
  return (
    <>
      {[92, 126, 274, 308].map((x, index) => {
        const top = index === 1 || index === 2 ? 74 : 96;
        return (
          <g key={x}>
            <path className="wall" d={`M${x - 5} 252V${top + 26}H${x + 5}V252Z`} />
            <path className="roof" d={`M${x - 6} ${top + 27}L${x} ${top - 8}L${x + 6} ${top + 27}ZM${x - 9} ${top + 60}H${x + 9}V${top + 66}H${x - 9}Z`} />
          </g>
        );
      })}
      <path className="landmark" d="M138 252V196Q138 172 162 168Q164 118 200 112Q236 118 238 168Q262 172 262 196V252Z" />
      <path className="roof" d="M198 112V90H202V112ZM160 168H240V174H160ZM138 200H262V205H138Z" />
      <path className="lit" d="M170 192V184a5 5 0 0 1 10 0V192ZM195 192V184a5 5 0 0 1 10 0V192ZM220 192V184a5 5 0 0 1 10 0V192ZM150 236V222a7 7 0 0 1 14 0V236ZM236 236V222a7 7 0 0 1 14 0V236ZM188 252V226a12 12 0 0 1 24 0V252Z" />
      {dots([[74, 250, 14], [112, 254, 12], [288, 254, 13], [326, 250, 14]], "bloom")}
      {dots([[94, 246, 9], [306, 246, 9], [134, 256, 8], [264, 256, 8]], "bloom-light")}
    </>
  );
}

function Londyn() {
  return (
    <>
      <path className="wall" d="M60 252V196H72V184H80V196H100V184H108V196H128V184H136V196H156V252ZM250 252V206H340V252Z" />
      <path className="lit" d={windows(68, 208, 8, 3) + windows(258, 216, 7, 2)} />
      <path className="landmark" d="M172 252V96H228V252Z" />
      <path className="roof" d="M166 90H234V98H166ZM176 90L190 62H210L224 90ZM192 62L200 22L208 62ZM168 146H232V151H168Z" />
      <circle className="white" cx="200" cy="122" r="20" />
      <path className="roof" d="M198.5 108H201.5V122H198.5ZM199 120.5H211V123.5H199Z" />
      <path className="lit" d="M182 162h6v76h-6ZM197 162h6v76h-6ZM212 162h6v76h-6Z" />
      {dots([[72, 250, 22], [108, 254, 18], [292, 254, 18], [326, 246, 24]], "bloom")}
      {dots([[88, 244, 11], [312, 238, 11], [270, 256, 10]], "bloom-light")}
    </>
  );
}

function Barcelona() {
  return (
    <>
      <circle className="sun" cx="300" cy="74" r="24" />
      <path className="far" d="M60 252V214Q140 186 210 208T340 202V252Z" />
      {[[134, 96], [174, 52], [226, 52], [266, 96]].map(([x, top]) => (
        <g key={x}>
          <path className="landmark" d={`M${x - 18} 252Q${x - 16} ${top + 50} ${x - 4} ${top}H${x + 4}Q${x + 16} ${top + 50} ${x + 18} 252Z`} />
          <circle className="bloom" cx={x} cy={top - 3} r="7" />
          <path className="wall" d={[40, 58, 76, 94].map((y) => `M${x - 6} ${top + y}h4v10h-4ZM${x + 2} ${top + y}h4v10h-4Z`).join("")} />
        </g>
      ))}
      <path className="roof" d="M112 252V206L200 150L288 206V252Z" />
      <path className="lit" d="M184 252V222a16 16 0 0 1 32 0V252ZM138 252V230a9 9 0 0 1 18 0V252ZM244 252V230a9 9 0 0 1 18 0V252Z" />
      <circle className="lit" cx="200" cy="184" r="10" />
    </>
  );
}

function Ateny() {
  return (
    <>
      <circle className="sun" cx="292" cy="68" r="24" />
      <path className="far" d="M60 252V226L96 204H306L340 230V252Z" />
      <path className="landmark" d="M94 132L200 84L306 132ZM98 136H302V148H98ZM92 200H308V208H92ZM84 208H316V217H84Z" />
      <path className="wall" d="M124 128L200 94L276 128Z" />
      <path className="lit" d="M106 148H294V200H106Z" />
      {[104, 134, 164, 194, 224, 254, 284].map((x) => (
        <path key={x} className="landmark" d={`M${x - 2} 148H${x + 14}V153H${x + 12}L${x + 13} 200H${x - 1}L${x} 153H${x - 2}Z`} />
      ))}
      {dots([[70, 246, 15], [102, 250, 12], [302, 250, 13], [332, 244, 16]], "bloom")}
    </>
  );
}

function Lizbona() {
  return (
    <>
      <path className="wall" d="M60 252V116H122V252ZM278 252V100H340V252Z" />
      <path className="roof" d="M54 118L91 92L128 118ZM272 102L309 76L346 102Z" />
      <path className="lit" d="M72 132h14v22h-14ZM98 132h14v22h-14ZM72 170h14v22h-14ZM290 118h14v22h-14ZM316 118h14v22h-14ZM316 156h14v22h-14Z" />
      <path className="roof" d="M60 72H340V74.5H60ZM198 74L186 104H190L202 74Z" />
      <path className="white" d="M136 112Q138 102 150 102H250Q262 102 264 112V170H136Z" />
      <path className="landmark" d="M136 166H264V232Q264 238 258 238H142Q136 238 136 232Z" />
      <path className="roof" d="M130 110H270V117H130ZM148 238H252V246H148Z" />
      <path className="far" d="M146 124H178V162H146ZM184 124H216V162H184ZM222 124H254V162H222Z" />
      <circle className="roof" cx="200" cy="202" r="13" />
      <circle className="white" cx="200" cy="202" r="9" />
      {dots([[156, 212, 6], [244, 212, 6]], "white")}
      {dots([[166, 248, 9], [234, 248, 9]], "roof")}
    </>
  );
}

function Praga() {
  return (
    <>
      <path className="far" d="M60 252V190L110 168L170 186L250 164L340 192V252Z" />
      {[164, 236].map((x) => (
        <g key={x}>
          <path className="landmark" d={`M${x - 20} 252V120H${x + 20}V252Z`} />
          <path className="roof" d={`M${x - 22} 122L${x} 36L${x + 22} 122ZM${x - 24} 122V94L${x - 18} 122ZM${x + 24} 122V94L${x + 18} 122Z`} />
          <path className="lit" d={`M${x - 11} 154V138a4 4 0 0 1 8 0V154ZM${x + 3} 154V138a4 4 0 0 1 8 0V154ZM${x - 11} 188V172a4 4 0 0 1 8 0V188ZM${x + 3} 188V172a4 4 0 0 1 8 0V188Z`} />
        </g>
      ))}
      <path className="landmark" d="M184 252V166L200 142L216 166V252Z" />
      <path className="lit" d="M193 196V178a7 7 0 0 1 14 0V196Z" />
      <path className="wall" d="M76 220L108 192L140 220V252H76ZM260 220L292 192L324 220V252H260ZM156 228L200 204L244 228V252H156Z" />
      <path className="lit" d="M90 226h10v12h-10ZM114 226h10v12h-10ZM274 226h10v12h-10ZM298 226h10v12h-10ZM180 232h10v12h-10ZM210 232h10v12h-10Z" />
      {dots([[70, 252, 17], [146, 256, 13], [254, 256, 13], [332, 250, 18]], "bloom")}
      {dots([[88, 248, 10], [314, 248, 10]], "bloom-light")}
    </>
  );
}

function Budapeszt() {
  return (
    <>
      <path className="far" d="M60 252V206Q120 178 200 196T340 186V252Z" />
      <path className="wall" d="M74 234V182H326V234Z" />
      {[82, 112, 142, 258, 288, 318].map((x) => (
        <path key={x} className="roof" d={`M${x - 5} 184V166L${x} 142L${x + 5} 166V184Z`} />
      ))}
      <path className="landmark" d="M156 234V160H244V234ZM168 160V138H232V160Z" />
      <path className="roof" d="M168 138Q168 88 200 80Q232 88 232 138ZM197 82L200 38L203 82ZM156 162L162 128L168 162ZM232 162L238 128L244 162Z" />
      <path className="lit" d={windows(84, 194, 6, 3) + windows(256, 194, 6, 3)} />
      <path className="lit" d="M172 200V178a5 5 0 0 1 10 0V200ZM195 200V178a5 5 0 0 1 10 0V200ZM218 200V178a5 5 0 0 1 10 0V200ZM190 234V216a10 10 0 0 1 20 0V234Z" />
      <path className="landmark" d="M66 232H334V240H66Z" />
      <path className="far" d="M66 240H334V252H66Z" />
      {dots([[68, 238, 18], [330, 236, 20]], "bloom")}
      {dots([[88, 246, 11], [308, 246, 11]], "bloom-light")}
    </>
  );
}

function Edynburg() {
  return (
    <>
      <path className="far" d="M60 252V190Q104 150 150 184T340 170V252Z" />
      <path className="trunk" d="M76 252L104 196L128 186L146 166H272L286 182L304 200L326 252Z" />
      <path className="landmark" d="M126 188V146H134V138H142V146H150V138H158V146H166V188ZM162 188V108H170V100H178V108H188V100H196V108H206V100H214V108H222V188ZM218 188V132H226V124H234V132H244V124H252V132H262V124H270V132H278V188Z" />
      <path className="roof" d="M226 132L248 104L270 132ZM190 100V62H193V100Z" />
      <path className="bloom" d="M193 62H222L214 71L222 80H193Z" />
      <path className="lit" d="M138 158h7v11h-7ZM174 122h7v12h-7ZM200 122h7v12h-7ZM187 148h9v14h-9ZM236 146h7v12h-7ZM256 146h7v12h-7Z" />
      {dots([[72, 248, 20], [108, 254, 16], [292, 254, 16], [330, 246, 22]], "bloom")}
      {dots([[90, 242, 11], [312, 240, 11], [140, 256, 9]], "bloom-light")}
    </>
  );
}

function Wieden() {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <>
      <path className="far" d="M60 252V214H96V200H128V252ZM272 252V204H306V216H340V252Z" />
      <path className="roof" d="M194 138L146 252H158L200 156L242 252H254L206 138Z" />
      {[0, 45, 90, 135].map((angle) => (
        <rect key={angle} className="wall" x="199" y="56" width="2.5" height="172" transform={`rotate(${angle} 200 142)`} />
      ))}
      <path className="landmark" fillRule="evenodd" d="M200 52a90 90 0 1 0 .1 0ZM200 60a82 82 0 1 1 -.1 0Z" />
      <circle className="landmark" cx="200" cy="142" r="12" />
      {angles.map((angle) => {
        const x = Math.round(200 + 86 * Math.cos((angle * Math.PI) / 180));
        const y = Math.round(142 + 86 * Math.sin((angle * Math.PI) / 180));
        return (
          <g key={angle}>
            <rect className="bloom" x={x - 13} y={y - 8} width="26" height="18" rx="3" />
            <path className="lit" d={`M${x - 9} ${y - 4}h7v7h-7ZM${x + 2} ${y - 4}h7v7h-7Z`} />
          </g>
        );
      })}
      {dots([[82, 90, 3.5], [104, 50, 3], [92, 160, 3], [306, 60, 3.5], [320, 116, 3], [298, 178, 3], [160, 110, 3], [236, 176, 3]], "white")}
    </>
  );
}

function Kopenhaga() {
  const houses = [
    { x: 72, top: 134, color: "landmark" },
    { x: 124, top: 116, color: "bloom-light" },
    { x: 176, top: 128, color: "wall" },
    { x: 228, top: 110, color: "bloom" },
    { x: 280, top: 130, color: "far" },
  ];
  return (
    <>
      {houses.map(({ x, top, color }) => (
        <g key={x}>
          <path className="roof" d={`M${x - 2} ${top + 2}L${x + 8} ${top - 30}H${x + 42}L${x + 52} ${top + 2}Z`} />
          <path className="white" d={`M${x + 6} ${top - 24}L${x + 8} ${top - 32}H${x + 42}L${x + 44} ${top - 24}Q${x + 25} ${top - 18} ${x + 6} ${top - 24}Z`} />
          <rect className={color} x={x} y={top} width="50" height={234 - top} />
          <path className="lit" d={[14, 44, 74].map((y) => `M${x + 8} ${top + y}h12v17h-12ZM${x + 30} ${top + y}h12v17h-12Z`).join("")} />
        </g>
      ))}
      <path className="roof" d="M60 232H340V252H60ZM198 226V146H202V226Z" />
      <path className="white" d="M204 152L250 214H204ZM196 162V214H160Z" />
      <path className="bloom" d="M138 224H268L252 254H156Z" />
      <path className="white" d="M138 222H268L265 229H141Z" />
      {dots([[86, 62, 3.5], [140, 48, 3], [196, 70, 3.5], [262, 44, 3], [318, 66, 3.5]], "white")}
    </>
  );
}

function Reykjavik() {
  return (
    <>
      <path className="bloom" d="M60 96Q120 36 190 70T340 40V62Q270 78 196 92T60 126Z" />
      <path className="bloom-light" d="M60 70Q130 24 200 46T340 24V34Q264 52 198 62T60 88Z" />
      <path className="far" d="M60 252V212L104 178L140 204L176 184L244 200L292 170L340 210V252Z" />
      <path className="landmark" d="M194 58H206V80H214V104H222V128H230V150H240V172H250V192H262V210H276V226H292V252H108V226H124V210H138V192H150V172H160V150H170V128H178V104H186V80H194Z" />
      <path className="wall" d="M188 82h4v170h-4ZM208 82h4v170h-4ZM172 130h4v122h-4ZM224 130h4v122h-4ZM153 174h4v78h-4ZM243 174h4v78h-4ZM130 212h4v40h-4ZM266 212h4v40h-4Z" />
      <path className="white" d="M199 32H201V40H206V42H201V58H199V42H194V40H199Z" />
      <circle className="lit" cx="200" cy="126" r="9" />
      <path className="lit" d="M192 252V222a8 8 0 0 1 16 0V252ZM197 146h6v52h-6Z" />
      {dots([[86, 150, 3.5], [112, 120, 3], [132, 160, 3], [280, 130, 3.5], [314, 104, 3], [304, 160, 3]], "white")}
    </>
  );
}

// Rysunek i kwadratowy wycinek, który widać na ikonie.
const ICONS = {
  tokio: { Drawing: Tokio, viewBox: "45 10 280 280" },
  rzym: { Drawing: Rzym, viewBox: "62 10 280 280" },
  "nowy-jork": { Drawing: NowyJork, viewBox: "92 10 280 280" },
  paryz: { Drawing: Paryz, viewBox: "60 10 280 280" },
  amsterdam: { Drawing: Amsterdam, viewBox: "60 10 280 280" },
  stambul: { Drawing: Stambul, viewBox: "60 10 280 280" },
  londyn: { Drawing: Londyn, viewBox: "60 10 280 280" },
  barcelona: { Drawing: Barcelona, viewBox: "60 10 280 280" },
  ateny: { Drawing: Ateny, viewBox: "60 10 280 280" },
  lizbona: { Drawing: Lizbona, viewBox: "60 10 280 280" },
  praga: { Drawing: Praga, viewBox: "60 10 280 280" },
  budapeszt: { Drawing: Budapeszt, viewBox: "60 10 280 280" },
  edynburg: { Drawing: Edynburg, viewBox: "60 10 280 280" },
  wieden: { Drawing: Wieden, viewBox: "60 10 280 280" },
  kopenhaga: { Drawing: Kopenhaga, viewBox: "60 10 280 280" },
  reykjavik: { Drawing: Reykjavik, viewBox: "60 10 280 280" },
};

export default function CityIcon({ id }: { id: PlaceId }) {
  const { Drawing, viewBox } = ICONS[id];
  return (
    <svg className={`city-icon ${id}`} viewBox={viewBox} aria-hidden="true">
      <Drawing />
      <rect className="ground" y="250" width="400" height="50" />
    </svg>
  );
}
