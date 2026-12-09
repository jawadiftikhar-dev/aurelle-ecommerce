/* ==========================================================================
   Aurelle · Generative product artwork
   Every product image is an original SVG illustration built from its
   category silhouette, colour palette and gallery scene.
   ========================================================================== */

window.AURELLE_ART = (function () {
  const palettes = {
    sand:  { bg1: '#efe6d5', bg2: '#d8c4a5', ink: '#292319', accent: '#b2502c', accent2: '#a8844c' },
    ink:   { bg1: '#2a2620', bg2: '#141210', ink: '#f3ead9', accent: '#c79560', accent2: '#8f6b43' },
    sage:  { bg1: '#e6e9de', bg2: '#c3cbb6', ink: '#25301f', accent: '#68735e', accent2: '#b2502c' },
    clay:  { bg1: '#f2ddd0', bg2: '#dfb59c', ink: '#2d2018', accent: '#b2502c', accent2: '#7f3f24' },
    bone:  { bg1: '#f5f1e8', bg2: '#e3dccd', ink: '#241f18', accent: '#a8844c', accent2: '#b2502c' },
    ocean: { bg1: '#dfe7e8', bg2: '#b4c6c9', ink: '#1c2a2d', accent: '#476a70', accent2: '#b2502c' },
    plum:  { bg1: '#eadfe0', bg2: '#d3b9bd', ink: '#2c1d22', accent: '#7d4a56', accent2: '#a8844c' },
    olive: { bg1: '#e9e6d8', bg2: '#cfcaae', ink: '#29281c', accent: '#7b7a4c', accent2: '#b2502c' },
    midnight: { bg1: '#1e2529', bg2: '#0e1214', ink: '#eef0ea', accent: '#9fb4b6', accent2: '#c79560' }
  };

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const shapes = {
    headphones: (p) => `
      <path d="M252 552V470c0-86 66-156 148-156s148 70 148 156v82" fill="none" stroke="${p.ink}" stroke-width="17" stroke-linecap="round"/>
      <rect x="196" y="500" width="112" height="194" rx="56" fill="${p.accent}"/>
      <rect x="492" y="500" width="112" height="194" rx="56" fill="${p.accent}"/>
      <rect x="226" y="530" width="52" height="134" rx="26" fill="${p.ink}" opacity=".28"/>
      <rect x="522" y="530" width="52" height="134" rx="26" fill="${p.ink}" opacity=".28"/>
      <circle cx="400" cy="472" r="9" fill="${p.ink}"/>`,

    watch: (p) => `
      <rect x="328" y="250" width="144" height="210" rx="48" fill="${p.accent}" opacity=".9"/>
      <rect x="328" y="540" width="144" height="210" rx="48" fill="${p.accent}" opacity=".9"/>
      <rect x="300" y="366" width="200" height="268" rx="64" fill="${p.ink}"/>
      <rect x="324" y="390" width="152" height="220" rx="42" fill="${p.bg1}"/>
      <circle cx="400" cy="500" r="66" fill="none" stroke="${p.accent}" stroke-width="3" opacity=".8"/>
      <path d="M400 500V448M400 500l38 22" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="400" cy="500" r="6" fill="${p.ink}"/>
      <path d="M400 444v10M400 546v10M344 500h10M446 500h10" stroke="${p.ink}" stroke-width="3" opacity=".55"/>`,

    bag: (p) => `
      <path d="M268 430h264l32 316H236z" fill="${p.accent}" opacity=".94"/>
      <path d="M332 438v-46c0-44 30-78 68-78s68 34 68 78v46" fill="none" stroke="${p.ink}" stroke-width="14" stroke-linecap="round"/>
      <path d="M268 486h264" stroke="${p.ink}" stroke-width="3" opacity=".25"/>
      <rect x="384" y="514" width="32" height="44" rx="9" fill="${p.ink}"/>
      <path d="M236 700h328" stroke="${p.ink}" stroke-width="2" opacity=".18"/>
      <circle cx="400" cy="536" r="5" fill="${p.bg1}"/>`,

    lamp: (p) => `
      <circle cx="400" cy="392" r="132" fill="${p.accent2}" opacity=".16"/>
      <path d="M294 438l42-148h128l42 148z" fill="${p.accent}"/>
      <path d="M294 438h212" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>
      <path d="M400 438v264" stroke="${p.ink}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="400" cy="710" rx="92" ry="15" fill="${p.ink}" opacity=".28"/>
      <path d="M340 330c22-16 98-16 120 0" fill="none" stroke="${p.bg1}" stroke-width="3" opacity=".45"/>`,

    perfume: (p) => `
      <path d="M336 356h128v56H336z" fill="${p.ink}" opacity=".9"/>
      <rect x="370" y="286" width="60" height="74" rx="9" fill="${p.ink}"/>
      <rect x="316" y="398" width="168" height="266" rx="26" fill="${p.accent}" opacity=".92"/>
      <rect x="344" y="452" width="112" height="152" rx="5" fill="${p.bg1}" opacity=".9"/>
      <text x="400" y="506" text-anchor="middle" font-family="Georgia, serif" font-size="17" letter-spacing="3" fill="${p.ink}">AURELLE</text>
      <text x="400" y="530" text-anchor="middle" font-family="Georgia, serif" font-size="8" letter-spacing="2" fill="${p.ink}" opacity=".65">EAU DE PARFUM</text>
      <path d="M540 300c20 12 30 30 30 50" fill="none" stroke="${p.accent2}" stroke-width="3" opacity=".5" stroke-dasharray="2 8" stroke-linecap="round"/>
      <circle cx="538" cy="290" r="4" fill="${p.accent2}" opacity=".6"/>`,

    sneaker: (p) => `
      <path d="M212 646c56-8 98-38 130-78l48-58c24-29 58-20 76 10l30 50c30 20 74 26 106 40 28 12 48 36 48 68v26H212z" fill="${p.accent}" opacity=".94"/>
      <path d="M212 704h438" stroke="${p.ink}" stroke-width="12" stroke-linecap="round"/>
      <path d="M212 646v58M650 704v-26" stroke="${p.ink}" stroke-width="12" stroke-linecap="round"/>
      <path d="M300 622h138" stroke="${p.bg1}" stroke-width="8" stroke-linecap="round" opacity=".8"/>
      <path d="M320 584h120" stroke="${p.bg1}" stroke-width="6" stroke-linecap="round" opacity=".65"/>
      <path d="M430 526l32 40M462 518l32 44M494 516l32 48" stroke="${p.ink}" stroke-width="4" opacity=".55"/>
      <circle cx="590" cy="628" r="12" fill="${p.bg1}" opacity=".5"/>`,

    camera: (p) => `
      <rect x="264" y="390" width="272" height="196" rx="28" fill="${p.ink}"/>
      <rect x="328" y="356" width="82" height="44" rx="9" fill="${p.ink}"/>
      <circle cx="400" cy="488" r="76" fill="${p.accent}"/>
      <circle cx="400" cy="488" r="48" fill="${p.bg1}"/>
      <circle cx="400" cy="488" r="26" fill="${p.ink}" opacity=".85"/>
      <circle cx="414" cy="472" r="7" fill="${p.bg1}" opacity=".5"/>
      <circle cx="498" cy="432" r="9" fill="${p.accent2}"/>
      <rect x="282" y="414" width="34" height="18" rx="4" fill="${p.accent2}" opacity=".8"/>
      <path d="M300 560h70" stroke="${p.bg1}" stroke-width="4" opacity=".3" stroke-linecap="round"/>`,

    chair: (p) => `
      <path d="M306 438c0-56 42-98 94-98s94 42 94 98v112H306z" fill="${p.accent}" opacity=".92"/>
      <rect x="282" y="536" width="236" height="58" rx="26" fill="${p.ink}"/>
      <path d="M316 594v140M484 594v140" stroke="${p.ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M316 734h-26M484 734h26" stroke="${p.ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M330 470h140" stroke="${p.bg1}" stroke-width="3" opacity=".4"/>`,

    sunglasses: (p) => `
      <rect x="212" y="438" width="158" height="116" rx="56" fill="${p.accent}" opacity=".95"/>
      <rect x="430" y="438" width="158" height="116" rx="56" fill="${p.accent}" opacity=".95"/>
      <path d="M370 468h60" stroke="${p.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M212 460l-48-16M588 460l48-16" stroke="${p.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M248 470h88" stroke="${p.bg1}" stroke-width="9" stroke-linecap="round" opacity=".4"/>
      <path d="M466 470h88" stroke="${p.bg1}" stroke-width="9" stroke-linecap="round" opacity=".4"/>`,

    candle: (p) => `
      <rect x="308" y="452" width="184" height="240" rx="20" fill="${p.accent}" opacity=".92"/>
      <ellipse cx="400" cy="452" rx="92" ry="18" fill="${p.bg1}" opacity=".8"/>
      <rect x="392" y="418" width="16" height="34" fill="${p.ink}"/>
      <path d="M400 328c-30 40-22 70 0 90 22-20 30-50 0-90z" fill="${p.accent2}"/>
      <circle cx="400" cy="372" r="58" fill="${p.accent2}" opacity=".14"/>
      <text x="400" y="560" text-anchor="middle" font-family="Georgia, serif" font-size="14" letter-spacing="2" fill="${p.bg1}" opacity=".8">NOCTURNE</text>
      <text x="400" y="584" text-anchor="middle" font-family="Georgia, serif" font-size="8" letter-spacing="2" fill="${p.bg1}" opacity=".55">AURELLE</text>`,

    speaker: (p) => `
      <rect x="308" y="316" width="184" height="352" rx="76" fill="${p.accent}"/>
      <circle cx="400" cy="420" r="48" fill="${p.ink}" opacity=".16"/>
      <circle cx="400" cy="420" r="18" fill="${p.bg1}"/>
      <circle cx="400" cy="560" r="62" fill="${p.ink}" opacity=".12"/>
      <circle cx="400" cy="560" r="26" fill="${p.bg1}"/>
      <path d="M366 632h68" stroke="${p.bg1}" stroke-width="3" opacity=".5" stroke-linecap="round"/>`,

    vase: (p) => `
      <path d="M352 386c0 62-58 92-58 178 0 78 48 138 106 138s106-60 106-138c0-86-58-116-58-178z" fill="${p.accent}" opacity=".92"/>
      <path d="M358 386h84" stroke="${p.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M400 386c0-84-38-122-78-150M400 386c8-72 48-112 86-132" fill="none" stroke="${p.ink}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="322" cy="250" rx="32" ry="13" transform="rotate(-34 322 250)" fill="${p.accent2}" opacity=".8"/>
      <ellipse cx="486" cy="268" rx="32" ry="13" transform="rotate(30 486 268)" fill="${p.accent2}" opacity=".7"/>`,

    wallet: (p) => `
      <rect x="276" y="400" width="248" height="222" rx="26" fill="${p.accent}"/>
      <path d="M276 462h248" stroke="${p.ink}" stroke-width="3" opacity=".22"/>
      <rect x="438" y="478" width="104" height="74" rx="16" fill="${p.ink}"/>
      <circle cx="482" cy="515" r="10" fill="${p.bg1}"/>
      <rect x="300" y="426" width="82" height="112" rx="8" fill="${p.bg1}" opacity=".3" transform="rotate(-6 300 426)"/>
      <path d="M300 560h80" stroke="${p.bg1}" stroke-width="3" opacity=".3"/>`,

    journal: (p) => `
      <rect x="296" y="326" width="214" height="338" rx="14" fill="${p.accent}"/>
      <rect x="296" y="326" width="20" height="338" fill="${p.ink}" opacity=".22"/>
      <path d="M378 326v188l32-22 32 22V326" fill="${p.bg1}" opacity=".55"/>
      <path d="M404 440h76M404 478h76M404 516h48" stroke="${p.bg1}" stroke-width="4" opacity=".45"/>
      <text x="420" y="604" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="2" fill="${p.bg1}" opacity=".6">AURELLE</text>`,

    rings: (p) => `
      <circle cx="344" cy="466" r="78" fill="none" stroke="${p.accent}" stroke-width="10"/>
      <circle cx="462" cy="532" r="78" fill="none" stroke="${p.accent2}" stroke-width="10"/>
      <circle cx="344" cy="388" r="11" fill="${p.ink}"/>
      <circle cx="462" cy="454" r="11" fill="${p.ink}"/>
      <circle cx="344" cy="466" r="78" fill="none" stroke="${p.bg1}" stroke-width="2" opacity=".3"/>`,

    bottle: (p) => `
      <rect x="336" y="410" width="128" height="248" rx="20" fill="${p.accent}" opacity=".94"/>
      <rect x="366" y="352" width="68" height="66" rx="9" fill="${p.ink}"/>
      <path d="M384 352v-60h32v60" fill="none" stroke="${p.ink}" stroke-width="8"/>
      <rect x="358" y="462" width="84" height="112" rx="5" fill="${p.bg1}" opacity=".88"/>
      <text x="400" y="506" text-anchor="middle" font-family="Georgia, serif" font-size="12" letter-spacing="1" fill="${p.ink}">AURELLE</text>
      <text x="400" y="526" text-anchor="middle" font-family="Georgia, serif" font-size="7" letter-spacing="1" fill="${p.ink}" opacity=".6">SERUM 30ML</text>
      <path d="M400 300v-34" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>`,

    blanket: (p) => `
      <path d="M272 414h256v214c-42 22-84 22-128 0s-86-22-128 0z" fill="${p.accent}" opacity=".92"/>
      <path d="M272 470h256M272 526h256M272 582h256" stroke="${p.bg1}" stroke-width="3" opacity=".28"/>
      <path d="M272 628c42-22 86-22 128 0s86 22 128 0" fill="none" stroke="${p.ink}" stroke-width="5" opacity=".25"/>
      <path d="M300 414v-24M344 414v-24M388 414v-24M432 414v-24M476 414v-24" stroke="${p.ink}" stroke-width="4" opacity=".3"/>`,

    floorlamp: (p) => `
      <path d="M366 288h68l34 140H332z" fill="${p.accent}"/>
      <path d="M400 428v278" stroke="${p.ink}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="400" cy="716" rx="72" ry="12" fill="${p.ink}" opacity=".3"/>
      <circle cx="400" cy="360" r="92" fill="${p.accent2}" opacity=".12"/>`
  };

  function sceneTransform(scene) {
    if (scene === 1) return 'translate(400 500) scale(1.55) translate(-400 -500) translate(-52 36)';
    if (scene === 2) return 'translate(400 500) scale(.78) translate(-400 -500) translate(128 118)';
    return '';
  }

  function render(product, colorIndex, scene) {
    colorIndex = colorIndex || 0;
    scene = scene || 0;
    const color = product.colors[colorIndex % product.colors.length] || product.colors[0];
    const p = palettes[color.palette] || palettes.sand;
    const shape = shapes[product.shape] || shapes.lamp;
    const name = esc(product.name);
    const t = sceneTransform(scene);
    const deco = scene === 1
      ? `<circle cx="400" cy="500" r="330" fill="none" stroke="${p.ink}" stroke-width="1" opacity=".18"/>
         <text x="64" y="930" font-family="Georgia, serif" font-size="12" letter-spacing="3" fill="${p.ink}" opacity=".5">DETAIL / 0${(colorIndex % 3) + 1}</text>`
      : scene === 2
        ? `<circle cx="200" cy="700" r="180" fill="none" stroke="${p.ink}" stroke-width="1" opacity=".14"/>
           <text x="70" y="200" font-family="Georgia, serif" font-size="54" fill="${p.ink}" opacity=".85">Aurelle</text>
           <text x="72" y="232" font-family="Georgia, serif" font-size="11" letter-spacing="4" fill="${p.ink}" opacity=".5">OBJECTS OF DESIRE</text>`
        : `<circle cx="400" cy="500" r="296" fill="none" stroke="${p.ink}" stroke-width="1" opacity=".13"/>
           <circle cx="400" cy="500" r="246" fill="none" stroke="${p.ink}" stroke-width="1" opacity=".08" stroke-dasharray="2 10"/>`;

    const caption = scene === 2 ? '' : `<text x="400" y="944" text-anchor="middle" font-family="Georgia, serif" font-size="10" letter-spacing="6" fill="${p.ink}" opacity=".5">AURELLE</text>`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${p.bg1}"/>
          <stop offset="1" stop-color="${p.bg2}"/>
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".38" r=".55">
          <stop offset="0" stop-color="${p.accent2}" stop-opacity=".28"/>
          <stop offset="1" stop-color="${p.accent2}" stop-opacity="0"/>
        </radialGradient>
        <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".7" fill="${p.ink}" opacity=".10"/>
        </pattern>
      </defs>
      <rect width="800" height="1000" fill="url(#bg)"/>
      <rect width="800" height="1000" fill="url(#glow)"/>
      ${deco}
      <g transform="${t}">${shape(p)}</g>
      ${caption}
      <rect width="800" height="1000" fill="url(#dots)"/>
      <title>${name}</title>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  return { render, palettes };
})();
