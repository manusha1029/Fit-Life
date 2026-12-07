/**
 * FitLife – Custom Pastel Fitness Posture Illustrations
 * Clean, high-clarity SVG demonstration diagrams for every exercise.
 */
window.FitLife = window.FitLife || {};

window.FitLife.Illustrations = (function () {
  const skin = "#f7c7b8";
  const top = "#ec6fa4";
  const pants = "#7e57c2";
  const mat = "#d9ccf5";
  const guide = "#9c6ade";
  const accent = "#f48fb1";

  const svgWrap = (inner, label) => `
    <svg viewBox="0 0 260 170" role="img" aria-label="${label} demonstration illustration" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0f6" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#ede7fb" stop-opacity="0.7"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="244" height="154" rx="18" fill="url(#bgGrad)"/>
      ${inner}
    </svg>
  `;

  const diagrams = {
    "arm-circles": svgWrap(`
      <line x1="40" y1="146" x2="220" y2="146" stroke="${mat}" stroke-width="5" stroke-linecap="round"/>
      <!-- Legs -->
      <path d="M122 104 L115 144 M138 104 L145 144" stroke="${pants}" stroke-width="10" stroke-linecap="round"/>
      <!-- Torso -->
      <rect x="117" y="60" width="26" height="46" rx="11" fill="${top}"/>
      <!-- Head -->
      <circle cx="130" cy="41" r="13" fill="${skin}"/>
      <!-- Outstretched Arms -->
      <path d="M117 68 L62 68 M143 68 L198 68" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <!-- Circular motion guides -->
      <circle cx="62" cy="68" r="18" fill="none" stroke="${guide}" stroke-width="2.5" stroke-dasharray="5 4"/>
      <circle cx="198" cy="68" r="18" fill="none" stroke="${guide}" stroke-width="2.5" stroke-dasharray="5 4"/>
      <path d="M55 50 L62 50 L60 57" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M205 50 L198 50 L200 57" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Arm circles"),

    "wall-pushups": svgWrap(`
      <!-- Wall -->
      <rect x="200" y="20" width="16" height="130" rx="6" fill="${mat}"/>
      <line x1="40" y1="148" x2="224" y2="148" stroke="${mat}" stroke-width="4" stroke-linecap="round"/>
      <!-- Leaning body -->
      <line x1="94" y1="146" x2="132" y2="96" stroke="${pants}" stroke-width="10" stroke-linecap="round"/>
      <line x1="132" y1="96" x2="156" y2="58" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="164" cy="40" r="12" fill="${skin}"/>
      <!-- Arms pushing wall -->
      <path d="M150 64 L198 64" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <!-- Movement arrows -->
      <path d="M118 52 L134 52 M128 47 L134 52 L128 57" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Wall push-ups"),

    "bicep-curls": svgWrap(`
      <line x1="50" y1="146" x2="210" y2="146" stroke="${mat}" stroke-width="5" stroke-linecap="round"/>
      <path d="M122 104 L118 144 M138 104 L142 144" stroke="${pants}" stroke-width="10" stroke-linecap="round"/>
      <rect x="117" y="60" width="26" height="46" rx="11" fill="${top}"/>
      <circle cx="130" cy="41" r="13" fill="${skin}"/>
      <!-- Curled arms + dumbbells -->
      <path d="M117 68 L108 92 L95 72" fill="none" stroke="${skin}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M143 68 L152 92 L165 72" fill="none" stroke="${skin}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="85" y="66" width="18" height="7" rx="3.5" fill="${guide}"/>
      <rect x="157" y="66" width="18" height="7" rx="3.5" fill="${guide}"/>
      <path d="M84 96 Q78 82 88 72" fill="none" stroke="${accent}" stroke-width="2.5" stroke-dasharray="4 3"/>
      <path d="M176 96 Q182 82 172 72" fill="none" stroke="${accent}" stroke-width="2.5" stroke-dasharray="4 3"/>
    `, "Bicep curls"),

    "shoulder-taps": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- High plank body -->
      <line x1="66" y1="134" x2="128" y2="96" stroke="${pants}" stroke-width="10" stroke-linecap="round"/>
      <line x1="128" y1="96" x2="176" y2="66" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="192" cy="56" r="12" fill="${skin}"/>
      <!-- Supporting arm -->
      <line x1="172" y1="74" x2="172" y2="134" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <!-- Tapping arm -->
      <path d="M168 74 L148 84 L164 64" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="170" cy="66" r="7" fill="none" stroke="${guide}" stroke-width="2.5" stroke-dasharray="3 3"/>
    `, "Shoulder taps"),

    "squats": svgWrap(`
      <line x1="48" y1="146" x2="212" y2="146" stroke="${mat}" stroke-width="5" stroke-linecap="round"/>
      <!-- Squat posture -->
      <path d="M104 144 L112 108 L88 102" fill="none" stroke="${pants}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M138 144 L144 108 L112 102" fill="none" stroke="${pants}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="94" y1="100" x2="122" y2="58" stroke="${top}" stroke-width="15" stroke-linecap="round"/>
      <circle cx="128" cy="40" r="12" fill="${skin}"/>
      <!-- Arms forward for balance -->
      <line x1="120" y1="64" x2="164" y2="68" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <path d="M74 78 L74 106 M69 100 L74 106 L79 100" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Squats"),

    "lunges": svgWrap(`
      <line x1="36" y1="146" x2="224" y2="146" stroke="${mat}" stroke-width="5" stroke-linecap="round"/>
      <!-- Front bent leg -->
      <path d="M126 98 L166 102 L166 144" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Back bent leg -->
      <path d="M120 98 L94 128 L72 142" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Upright torso -->
      <rect x="114" y="52" width="22" height="48" rx="10" fill="${top}"/>
      <circle cx="125" cy="35" r="12" fill="${skin}"/>
      <path d="M125 60 L125 84" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
      <path d="M192 80 L192 108 M187 102 L192 108 L197 102" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Lunges"),

    "step-ups": svgWrap(`
      <!-- Step box -->
      <rect x="148" y="108" width="66" height="38" rx="8" fill="${mat}"/>
      <line x1="36" y1="146" x2="224" y2="146" stroke="${mat}" stroke-width="4" stroke-linecap="round"/>
      <!-- Working leg on step -->
      <path d="M124 88 L158 84 L172 108" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Trailing leg -->
      <line x1="118" y1="90" x2="96" y2="144" stroke="${pants}" stroke-width="10" stroke-linecap="round"/>
      <rect x="112" y="46" width="22" height="44" rx="10" fill="${top}"/>
      <circle cx="124" cy="30" r="11" fill="${skin}"/>
      <path d="M188 76 L188 52 M183 58 L188 52 L193 58" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Step-ups"),

    "glute-bridges": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- Shoulders on mat, hips lifted -->
      <circle cx="64" cy="122" r="11" fill="${skin}"/>
      <line x1="80" y1="126" x2="140" y2="94" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <path d="M140 94 L174 96 L184 134" fill="none" stroke="${pants}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="82" y1="132" x2="132" y2="132" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
      <!-- Upward hip arrow -->
      <path d="M138 78 L138 56 M133 62 L138 56 L143 62" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Glute bridges"),

    "side-leg-raises": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- Lying torso -->
      <circle cx="62" cy="116" r="11" fill="${skin}"/>
      <line x1="76" y1="124" x2="136" y2="124" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <!-- Bottom leg flat -->
      <line x1="136" y1="128" x2="206" y2="128" stroke="${pants}" stroke-width="9" stroke-linecap="round"/>
      <!-- Top leg lifted -->
      <line x1="136" y1="122" x2="196" y2="78" stroke="${accent}" stroke-width="9" stroke-linecap="round"/>
      <path d="M204 106 Q208 88 198 70" fill="none" stroke="${guide}" stroke-width="2.5" stroke-dasharray="4 3"/>
      <path d="M194 76 L198 69 L204 74" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Side leg raises"),

    "donkey-kicks": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- Tabletop hands & supporting knee -->
      <line x1="168" y1="88" x2="168" y2="134" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <path d="M96 90 L96 116 L72 134" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="98" y1="88" x2="168" y2="86" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="186" cy="78" r="11" fill="${skin}"/>
      <!-- Kicking leg bent 90 deg -->
      <path d="M96 86 L64 72 L64 42" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M50 56 L50 36 M45 42 L50 36 L55 42" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Donkey kicks"),

    "plank": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- Forearm -->
      <path d="M174 98 L174 132 L196 132" fill="none" stroke="${skin}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Straight line body -->
      <line x1="60" y1="132" x2="118" y2="110" stroke="${pants}" stroke-width="11" stroke-linecap="round"/>
      <line x1="118" y1="110" x2="174" y2="90" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="192" cy="82" r="11" fill="${skin}"/>
      <!-- Alignment line -->
      <line x1="60" y1="74" x2="192" y2="66" stroke="${guide}" stroke-width="2" stroke-dasharray="5 4"/>
    `, "Forearm plank"),

    "dead-bugs": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- Supine back flat -->
      <circle cx="64" cy="122" r="11" fill="${skin}"/>
      <line x1="78" y1="126" x2="146" y2="126" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <!-- Tabletop leg + extended leg -->
      <path d="M146 126 L146 92 L176 92" fill="none" stroke="${pants}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="146" y1="126" x2="206" y2="114" stroke="${accent}" stroke-width="9" stroke-linecap="round"/>
      <!-- Arm up + arm reaching back -->
      <line x1="92" y1="122" x2="92" y2="74" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
      <line x1="88" y1="122" x2="48" y2="108" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
    `, "Dead bugs"),

    "bird-dogs": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- Tabletop support -->
      <line x1="158" y1="88" x2="158" y2="134" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <path d="M102 90 L102 118 L78 134" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="102" y1="88" x2="158" y2="88" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="174" cy="78" r="11" fill="${skin}"/>
      <!-- Extended arm forward + leg back -->
      <line x1="162" y1="88" x2="214" y2="82" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
      <line x1="100" y1="88" x2="44" y2="84" stroke="${accent}" stroke-width="9" stroke-linecap="round"/>
    `, "Bird dogs"),

    "reverse-crunches": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <circle cx="64" cy="122" r="11" fill="${skin}"/>
      <line x1="78" y1="126" x2="142" y2="122" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <line x1="84" y1="132" x2="128" y2="132" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
      <!-- Curled knees -->
      <path d="M142 120 L132 82 L166 78" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M152 108 Q134 94 128 74" fill="none" stroke="${guide}" stroke-width="2.5" stroke-dasharray="4 3"/>
      <path d="M123 80 L128 73 L134 79" fill="none" stroke="${guide}" stroke-width="2.5" stroke-linecap="round"/>
    `, "Reverse crunches"),

    "fullbody-beginner": svgWrap(`
      <line x1="40" y1="146" x2="220" y2="146" stroke="${mat}" stroke-width="5" stroke-linecap="round"/>
      <path d="M122 106 L112 144 M138 106 L148 144" stroke="${pants}" stroke-width="10" stroke-linecap="round"/>
      <rect x="117" y="62" width="26" height="46" rx="11" fill="${top}"/>
      <circle cx="130" cy="44" r="12" fill="${skin}"/>
      <!-- Overhead energizing reach -->
      <path d="M118 68 L96 34 M142 68 L164 34" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="130" cy="84" r="56" fill="none" stroke="${guide}" stroke-width="2" stroke-dasharray="6 5" opacity="0.5"/>
    `, "Beginner full-body routine"),

    "fullbody-intermediate": svgWrap(`
      <line x1="40" y1="146" x2="220" y2="146" stroke="${mat}" stroke-width="5" stroke-linecap="round"/>
      <!-- Dynamic squat-to-press pose -->
      <path d="M112 144 L118 112 L100 106" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M146 144 L142 112 L124 106" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="112" y1="104" x2="132" y2="64" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="134" cy="46" r="12" fill="${skin}"/>
      <path d="M124 66 L108 34 M140 66 L158 34" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
      <path d="M62 70 L74 52 L66 52 L78 34" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    `, "Intermediate full-body workout"),

    "fullbody-routine": svgWrap(`
      <rect x="34" y="136" width="192" height="10" rx="5" fill="${mat}"/>
      <!-- Flowing stretch / Warrior / Crescent -->
      <path d="M124 100 L158 106 L160 136" fill="none" stroke="${pants}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="120" y1="100" x2="82" y2="136" stroke="${pants}" stroke-width="10" stroke-linecap="round"/>
      <line x1="122" y1="98" x2="128" y2="58" stroke="${top}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="130" cy="40" r="11" fill="${skin}"/>
      <path d="M124 62 L106 32 M134 62 L152 32" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
      <path d="M64 46 Q130 16 196 46" fill="none" stroke="${guide}" stroke-width="2.5" stroke-dasharray="5 4"/>
    `, "Full-body balanced routine")
  };

  function getSvg(id, fallbackLabel) {
    return diagrams[id] || diagrams["fullbody-routine"] || svgWrap("", fallbackLabel || "Exercise");
  }

  return { getSvg };
})();
