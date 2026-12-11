// 仮イラスト（このモックのために一から描いた簡単な図形）。本番はイラストレーターに依頼する前提。
// まさたかくんの顔は、現行サイトのキャラクターを図形で描き直したもの（本人の持ちもの）。
(function () {
  const INK = "#1d1d1d";
  function face(size) {
    return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="28" cy="112" r="18" fill="#F4E7D4" stroke="${INK}" stroke-width="8"/>
      <circle cx="172" cy="112" r="18" fill="#F4E7D4" stroke="${INK}" stroke-width="8"/>
      <circle cx="100" cy="105" r="76" fill="#F4E7D4" stroke="${INK}" stroke-width="8"/>
      <path d="M26 98 A76 76 0 0 1 174 98 L174 92 Q100 70 26 92 Z" fill="${INK}"/>
      <path d="M28 96 A74 74 0 0 1 172 96 Q100 76 28 96 Z" fill="${INK}"/>
      <path d="M98 34 L102 66" stroke="#F4E7D4" stroke-width="5" stroke-linecap="round"/>
      <circle cx="72" cy="112" r="22" fill="none" stroke="${INK}" stroke-width="7"/>
      <circle cx="128" cy="112" r="22" fill="none" stroke="${INK}" stroke-width="7"/>
      <path d="M94 112 L106 112" stroke="${INK}" stroke-width="7"/>
      <path d="M50 108 L32 102 M150 108 L168 102" stroke="${INK}" stroke-width="7"/>
      <circle cx="72" cy="112" r="6" fill="${INK}"/><circle cx="128" cy="112" r="6" fill="${INK}"/>
      <path d="M78 146 Q100 166 122 146" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    </svg>`;
  }
  const SKIN = ["#F6D7BF", "#E9B994", "#C98E66", "#F2CFB0"];
  function person(o) {
    const s = SKIN[o.skin || 0], sh = o.shirt, pa = o.pants || "#2E3A59", ha = o.hair || INK;
    const kid = o.kid, k = kid ? 0.72 : 1;
    let back = "", front = "", arms = "";
    if (o.prop === "randoseru") back += `<rect x="18" y="98" width="36" height="52" rx="10" fill="#E2483D"/>`;
    if (o.prop === "cane") front += `<path d="M104 150 L112 250" stroke="#8A5A3C" stroke-width="6" stroke-linecap="round"/><path d="M104 150 q-2 -12 10 -10" stroke="#8A5A3C" stroke-width="6" fill="none"/>`;
    if (o.prop === "report") front += `<rect x="78" y="112" width="36" height="46" rx="3" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M85 124h22M85 134h22M85 144h14" stroke="${INK}" stroke-width="3"/>`;
    if (o.prop === "phone") front += `<rect x="96" y="70" width="16" height="28" rx="3" fill="${INK}"/>`;
    if (o.prop === "flower") front += `<circle cx="104" cy="98" r="10" fill="#FF8FB1"/><circle cx="104" cy="98" r="4" fill="#FFE11A"/><path d="M104 108v30" stroke="#3A9A5B" stroke-width="4"/>`;
    const up = o.wave ? `<rect x="84" y="40" width="16" height="64" rx="8" fill="${sh}" transform="rotate(20 92 100)"/><circle cx="104" cy="40" r="10" fill="${s}"/>`
                      : `<rect x="86" y="96" width="16" height="62" rx="8" fill="${sh}" transform="rotate(-12 94 100)"/><circle cx="104" cy="156" r="9" fill="${s}"/>`;
    arms = `<rect x="18" y="96" width="16" height="62" rx="8" fill="${sh}" transform="rotate(10 26 100)"/><circle cx="18" cy="156" r="9" fill="${s}"/>` + up;
    const hair = {
      short: `<path d="M30 52 Q30 18 60 18 Q90 18 90 52 Q84 34 60 34 Q38 34 30 52Z" fill="${ha}"/>`,
      long: `<path d="M28 56 Q26 16 60 16 Q94 16 92 56 L94 96 Q84 90 86 56 Q80 36 60 36 Q40 36 34 56 Q36 90 26 96Z" fill="${ha}"/>`,
      bun: `<circle cx="60" cy="14" r="12" fill="${ha}"/><path d="M30 52 Q30 20 60 20 Q90 20 90 52 Q84 36 60 36 Q38 36 30 52Z" fill="${ha}"/>`,
      cap: `<path d="M28 44 Q30 16 60 16 Q90 16 92 44Z" fill="${ha}"/><rect x="60" y="38" width="40" height="8" rx="4" fill="${ha}"/>`,
      gray: `<path d="M30 52 Q30 20 60 20 Q90 20 90 52 Q80 38 60 38 Q40 38 30 52Z" fill="#C9C9C9"/>`
    }[o.hairStyle || "short"];
    return `<svg viewBox="0 0 120 260" class="fig" style="height:${Math.round(o.h * k)}px" aria-hidden="true"><g>
      ${back}
      <rect x="36" y="168" width="20" height="84" rx="9" fill="${pa}"/><rect x="64" y="168" width="20" height="84" rx="9" fill="${pa}"/>
      <ellipse cx="44" cy="252" rx="14" ry="6" fill="${INK}"/><ellipse cx="76" cy="252" rx="14" ry="6" fill="${INK}"/>
      <rect x="26" y="86" width="68" height="96" rx="24" fill="${sh}"/>
      ${arms}
      <circle cx="60" cy="56" r="32" fill="${s}"/>
      ${hair}
      <circle cx="49" cy="58" r="3.4" fill="${INK}"/><circle cx="71" cy="58" r="3.4" fill="${INK}"/>
      <path d="M50 72 Q60 80 70 72" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${front}</g></svg>`;
  }
  window.FIG = { face, person,
    crowd(h) {
      const P = [
        { shirt: "#2E9BD6", hairStyle: "long", skin: 0, prop: "report", h },
        { shirt: "#FF7A59", hairStyle: "short", skin: 1, kid: true, prop: "randoseru", wave: true, h },
        { shirt: "#7BC67E", hairStyle: "gray", skin: 3, prop: "cane", pants: "#6B5B4B", h },
        { shirt: "#B58CE0", hairStyle: "bun", skin: 2, prop: "flower", h },
        { shirt: "#FFC93C", hairStyle: "cap", skin: 0, kid: true, wave: true, h, hair: "#3159A6" },
        { shirt: "#F06292", hairStyle: "short", skin: 2, prop: "phone", h, hair: "#5A3A2A" },
        { shirt: "#4DB6AC", hairStyle: "long", skin: 1, wave: true, h, hair: "#7A4A2A" }
      ];
      return P.map(person);
    }
  };
})();
