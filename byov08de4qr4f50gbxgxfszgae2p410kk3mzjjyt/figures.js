// 仮イラスト（このモックのために一から描いた簡単な図形）。本番はイラストレーターに依頼する前提。
// 2026-12-17 版：色はすべてB案の色だけを使う（下の PAL）。肌色はB案の顔画像 face_on_yellow.png から採った1色。
(function () {
  const PAL = {
    y: "#FFE11A", ink: "#151515", blue: "#1F4E9E", sub: "#4a4a4a", paper: "#FFFDF2",
    white: "#FFFFFF", line: "#c9c3a8", line2: "#b4ad90", skin: "#F7E5D3"
  };
  const INK = PAL.ink;

  // まさたかくんの顔（現行サイトのキャラクターを図形で描き直したもの）
  function face(size) {
    const S = PAL.skin;
    return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="28" cy="112" r="18" fill="${S}" stroke="${INK}" stroke-width="8"/>
      <circle cx="172" cy="112" r="18" fill="${S}" stroke="${INK}" stroke-width="8"/>
      <circle cx="100" cy="105" r="76" fill="${S}" stroke="${INK}" stroke-width="8"/>
      <path d="M26 98 A76 76 0 0 1 174 98 L174 92 Q100 70 26 92 Z" fill="${INK}"/>
      <path d="M28 96 A74 74 0 0 1 172 96 Q100 76 28 96 Z" fill="${INK}"/>
      <path d="M98 34 L102 66" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="72" cy="112" r="22" fill="none" stroke="${INK}" stroke-width="7"/>
      <circle cx="128" cy="112" r="22" fill="none" stroke="${INK}" stroke-width="7"/>
      <path d="M94 112 L106 112" stroke="${INK}" stroke-width="7"/>
      <path d="M50 108 L32 102 M150 108 L168 102" stroke="${INK}" stroke-width="7"/>
      <circle cx="72" cy="112" r="6" fill="${INK}"/><circle cx="128" cy="112" r="6" fill="${INK}"/>
      <path d="M78 146 Q100 166 122 146" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    </svg>`;
  }

  // まちの人（o.line=true で黒いふちどり＝ポスター風）
  function person(o) {
    const s = PAL.skin, sh = o.shirt, pa = o.pants || INK, ha = o.hair || INK;
    const k = o.kid ? 0.72 : 1;
    const L = o.line ? ` stroke="${INK}" stroke-width="4"` : "";
    let back = "", front = "";
    if (o.prop === "randoseru") back += `<rect x="18" y="98" width="36" height="52" rx="10" fill="${PAL.blue}"${L}/>`;
    if (o.prop === "cane") front += `<path d="M104 150 L112 250" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M104 150 q-2 -12 10 -10" stroke="${INK}" stroke-width="6" fill="none"/>`;
    if (o.prop === "report") front += `<rect x="78" y="112" width="36" height="46" rx="3" fill="${PAL.white}" stroke="${INK}" stroke-width="3"/><path d="M85 124h22M85 134h22M85 144h14" stroke="${INK}" stroke-width="3"/>`;
    if (o.prop === "phone") front += `<rect x="96" y="70" width="16" height="28" rx="3" fill="${PAL.white}" stroke="${INK}" stroke-width="3"/>`;
    if (o.prop === "flower") front += `<circle cx="104" cy="98" r="10" fill="${PAL.white}" stroke="${INK}" stroke-width="2"/><circle cx="104" cy="98" r="4" fill="${PAL.y}"/><path d="M104 108v30" stroke="${INK}" stroke-width="4"/>`;
    const up = o.wave ? `<rect x="84" y="40" width="16" height="64" rx="8" fill="${sh}" transform="rotate(20 92 100)"${L}/><circle cx="104" cy="40" r="10" fill="${s}"${L}/>`
                      : `<rect x="86" y="96" width="16" height="62" rx="8" fill="${sh}" transform="rotate(-12 94 100)"${L}/><circle cx="104" cy="156" r="9" fill="${s}"${L}/>`;
    const arms = `<rect x="18" y="96" width="16" height="62" rx="8" fill="${sh}" transform="rotate(10 26 100)"${L}/><circle cx="18" cy="156" r="9" fill="${s}"${L}/>` + up;
    const hair = {
      short: `<path d="M30 52 Q30 18 60 18 Q90 18 90 52 Q84 34 60 34 Q38 34 30 52Z" fill="${ha}"/>`,
      long: `<path d="M28 56 Q26 16 60 16 Q94 16 92 56 L94 96 Q84 90 86 56 Q80 36 60 36 Q40 36 34 56 Q36 90 26 96Z" fill="${ha}"/>`,
      bun: `<circle cx="60" cy="14" r="12" fill="${ha}"/><path d="M30 52 Q30 20 60 20 Q90 20 90 52 Q84 36 60 36 Q38 36 30 52Z" fill="${ha}"/>`,
      cap: `<path d="M28 44 Q30 16 60 16 Q90 16 92 44Z" fill="${ha}"/><rect x="60" y="38" width="40" height="8" rx="4" fill="${ha}"/>`,
      gray: `<path d="M30 52 Q30 20 60 20 Q90 20 90 52 Q80 38 60 38 Q40 38 30 52Z" fill="${PAL.line}"/>`
    }[o.hairStyle || "short"];
    return `<svg viewBox="0 0 120 260" class="fig" style="height:${Math.round(o.h * k)}px" aria-hidden="true"><g>
      ${back}
      <rect x="36" y="168" width="20" height="84" rx="9" fill="${pa}"${L}/><rect x="64" y="168" width="20" height="84" rx="9" fill="${pa}"${L}/>
      <ellipse cx="44" cy="252" rx="14" ry="6" fill="${INK}"/><ellipse cx="76" cy="252" rx="14" ry="6" fill="${INK}"/>
      <rect x="26" y="86" width="68" height="96" rx="24" fill="${sh}"${L}/>
      ${arms}
      <circle cx="60" cy="56" r="32" fill="${s}"${L}/>
      ${hair}
      <circle cx="49" cy="58" r="3.4" fill="${INK}"/><circle cx="71" cy="58" r="3.4" fill="${INK}"/>
      <path d="M50 72 Q60 80 70 72" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${front}</g></svg>`;
  }

  // 7人。黄色の地の上でも白い地の上でも見えるよう、服は青・白・墨・灰・砂色にする（黄色の服は使わない）
  function crowd(h, line) {
    const P = [
      { shirt: PAL.blue, hairStyle: "long", prop: "report", pants: INK },
      { shirt: PAL.white, hairStyle: "short", kid: true, prop: "randoseru", wave: true, pants: PAL.blue },
      { shirt: PAL.line2, hairStyle: "gray", prop: "cane", pants: PAL.sub },
      { shirt: INK, hairStyle: "bun", prop: "flower", pants: PAL.sub, hair: PAL.sub },
      { shirt: PAL.blue, hairStyle: "cap", kid: true, wave: true, pants: INK, hair: INK },
      { shirt: PAL.sub, hairStyle: "short", prop: "phone", pants: PAL.blue },
      { shirt: PAL.line, hairStyle: "long", wave: true, pants: INK, hair: PAL.sub }
    ];
    return P.map(p => person(Object.assign({ h, line }, p)));
  }

  // 小さな絵（120×120）。墨の線＋黄・白・青の面だけ
  const ST = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const ICON = {
    magnifier: `<rect x="18" y="14" width="58" height="76" rx="6" fill="${PAL.white}" ${ST}/><path d="M30 34h34M30 48h34M30 62h22" ${ST}/><circle cx="76" cy="76" r="22" fill="${PAL.y}" ${ST}/><path d="M92 92l16 16" ${ST} stroke-width="9"/>`,
    cane: `<path d="M10 96h100" ${ST}/>${[18, 34, 50, 66, 82, 98].map(x => `<circle cx="${x}" cy="86" r="6" fill="${PAL.y}" ${ST} stroke-width="4"/>`).join("")}<path d="M44 16 q-14 0 -14 14" fill="none" ${ST}/><path d="M44 16 L74 78" ${ST} stroke-width="6"/><circle cx="76" cy="80" r="4" fill="${INK}"/>`,
    bubbles: `<path d="M12 22h60a8 8 0 0 1 8 8v28a8 8 0 0 1 -8 8h-36l-14 12v-12h-10a8 8 0 0 1 -8 -8v-28a8 8 0 0 1 8 -8z" fill="${PAL.y}" ${ST}/><path d="M50 52h56a8 8 0 0 1 8 8v26a8 8 0 0 1 -8 8h-8v12l-14 -12h-34a8 8 0 0 1 -8 -8v-26a8 8 0 0 1 8 -8z" fill="${PAL.white}" ${ST}/><path d="M64 70h36M64 80h22" ${ST} stroke-width="4"/>`,
    randoseru: `<rect x="26" y="30" width="68" height="76" rx="14" fill="${PAL.blue}" ${ST}/><path d="M26 58 q34 -28 68 0" fill="${PAL.blue}" ${ST}/><rect x="52" y="66" width="16" height="12" rx="3" fill="${PAL.y}" ${ST} stroke-width="4"/><path d="M44 30 q16 -22 32 0" fill="none" ${ST}/>`,
    stroller: `<path d="M22 30 a40 40 0 0 1 40 40 h-40z" fill="${PAL.y}" ${ST}/><path d="M22 70h66l10 -34h14" fill="none" ${ST}/><circle cx="34" cy="94" r="10" fill="${PAL.white}" ${ST}/><circle cx="78" cy="94" r="10" fill="${PAL.white}" ${ST}/>`,
    tree: `<path d="M60 108V60" ${ST} stroke-width="8"/><circle cx="60" cy="44" r="30" fill="${PAL.y}" ${ST}/><circle cx="38" cy="58" r="16" fill="${PAL.y}" ${ST}/><circle cx="82" cy="58" r="16" fill="${PAL.y}" ${ST}/><path d="M8 108 q13 -10 26 0 t26 0 t26 0 t26 0" fill="none" stroke="${PAL.blue}" stroke-width="6" stroke-linecap="round"/>`,
    building: `<path d="M14 50 L60 18 L106 50" fill="${PAL.y}" ${ST}/><rect x="22" y="50" width="76" height="56" fill="${PAL.white}" ${ST}/>${[34, 54, 74].map(x => `<rect x="${x}" y="62" width="12" height="16" fill="${PAL.blue}" ${ST} stroke-width="3"/>`).join("")}<rect x="52" y="86" width="16" height="20" fill="${PAL.y}" ${ST} stroke-width="4"/>`,
    hand: `<path d="M40 106 V58 q0 -8 7 -8 t7 8 V30 q0 -8 7 -8 t7 8 v28 V26 q0 -8 7 -8 t7 8 v34 V36 q0 -8 7 -8 t7 8 v40 q0 30 -30 30z" fill="${PAL.white}" ${ST}/><path d="M40 70 l-12 -14 q-6 -6 -12 0 q-4 5 2 12 l22 28" fill="${PAL.white}" ${ST}/><circle cx="96" cy="20" r="8" fill="${PAL.y}" ${ST} stroke-width="4"/>`
  };
  function icon(name, size) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">${ICON[name]}</svg>`;
  }
  // しごと6件・テーマ6件に当てる絵の名前
  const WORK_ICONS = ["magnifier", "cane", "bubbles", "randoseru", "stroller", "tree"];
  const THEME_ICONS = { "子ども": "randoseru", "公共施設": "building", "議会改革": "bubbles", "手話": "hand", "情報公開": "magnifier", "みどり": "tree" };

  window.FIG = { PAL, face, person, crowd, icon, WORK_ICONS, THEME_ICONS };
})();
