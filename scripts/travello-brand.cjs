// Odśwież pliki graficzne po zmianie ikony lub ilustracji: node scripts/travello-brand.cjs
const fs = require("node:fs");
const ts = require("typescript");
const sharp = require("sharp");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

async function buildBrand() {
  const logo = fs.readFileSync("app/icon.svg","utf8");
  const png = await sharp(Buffer.from(logo)).resize(64,64).png().toBuffer();
  const header = Buffer.from([0,0,1,0,1,0,64,64,0,0,1,0,32,0,0,0,0,0,22,0,0,0]);
  header.writeUInt32LE(png.length,14);
  fs.writeFileSync("app/favicon.ico",Buffer.concat([header,png]));

  const { outputText } = ts.transpileModule(fs.readFileSync("app/components/Coast.tsx","utf8"), {
    compilerOptions:{ jsx:ts.JsxEmit.ReactJSX, module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020 }
  });
  const result = {};
  new Function("require","exports",outputText)(require,result);
  const css = fs.readFileSync("app/components/Landing.module.css","utf8");
  const colors = Object.fromEntries([...css.matchAll(/--([\w-]+):(?:light-dark\()?(#[\da-f]+)/gi)].map(m=>[m[1],m[2]]));
  const coast = renderToStaticMarkup(React.createElement(result.default))
    .replace(/var\(--([\w-]+)\)/g, (_,name)=>colors[name])
    .replace(/translate\((720|762|690) /g, (_,x)=>'translate('+ (Number(x)+160)+' ').replaceAll("href=","xlink:href=").replace(/^<svg[^>]*>/,'<svg y="200" width="1200" height="430" viewBox="0 0 1440 530" preserveAspectRatio="none">');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630">
    <defs><linearGradient id="sky" x2="1" y2=".2"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#a5e3f3"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#sky)"/>
    ${coast}
    ${logo.replace('width="512" height="512"', 'x="72" y="58" width="64" height="64"')}
    <g font-family="Arial, sans-serif" font-weight="bold" fill="#10313c">
      <text x="146" y="107" font-size="50" letter-spacing="-2">Travello</text>
      <text x="70" y="239" font-size="102" letter-spacing="-5">Wyskocz gdzieś</text>
      <text x="70" y="345" font-size="102" letter-spacing="-5" fill="#006a75">po zajęciach</text>
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile("app/opengraph-image.png");
}
buildBrand().catch(e=>{console.error(e);process.exitCode=1;});
