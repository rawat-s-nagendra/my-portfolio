// Hand-built animated SVG illustrations for the light design.

export function DeveloperIllustration() {
  return (
    <svg className="ill ill-dev" viewBox="0 0 520 420" role="img" aria-label="Illustration of a developer working next to a server rack">
      {/* floor + shadow */}
      <ellipse cx="270" cy="384" rx="240" ry="10" className="i-shadow" />
      <line x1="20" y1="380" x2="500" y2="380" className="i-floor" />

      {/* plant */}
      <g transform="translate(28 300)">
        <path d="M14 78 h32 l-5 -30 h-22 z" className="i-pot" />
        <path d="M30 48 C 20 30 8 28 2 10 C 18 14 28 26 30 48" className="i-leaf" />
        <path d="M30 48 C 34 26 46 18 58 4 C 58 24 44 36 30 48" className="i-leaf i-leaf-2" />
        <path d="M30 48 C 28 30 30 14 34 0 C 40 18 36 34 30 48" className="i-leaf" />
      </g>

      {/* floating code bubble */}
      <g className="i-float">
        <rect x="168" y="88" width="64" height="40" rx="12" className="i-bubble" />
        <path d="M184 128 l-4 12 l14 -12 z" className="i-bubble" />
        <text x="200" y="114" textAnchor="middle" className="i-bubble-text">{"</>"}</text>
      </g>

      {/* status pill above rack */}
      <g className="i-float i-float-2">
        <rect x="392" y="118" width="96" height="30" rx="15" className="i-pill" />
        <circle cx="410" cy="133" r="5" className="i-led-ok" />
        <text x="448" y="138" textAnchor="middle" className="i-pill-text">200 OK</text>
      </g>

      {/* chair */}
      <rect x="86" y="214" width="9" height="86" rx="4" className="i-chair" />
      <rect x="90" y="290" width="78" height="9" rx="4" className="i-chair" />
      <line x1="128" y1="299" x2="128" y2="362" className="i-chair-leg" />
      <path d="M100 368 h56" className="i-chair-leg" />
      <circle cx="102" cy="372" r="5" className="i-chair" />
      <circle cx="154" cy="372" r="5" className="i-chair" />

      {/* legs */}
      <path d="M138 292 L 204 296" className="i-limb i-pants" />
      <path d="M204 296 L 208 366" className="i-limb i-pants" />
      <ellipse cx="218" cy="372" rx="17" ry="7" className="i-shoe" />

      {/* torso */}
      <path d="M114 294 L117 228 Q119 204 143 204 L157 207 Q171 212 168 232 L163 294 Z" className="i-shirt" />

      {/* head */}
      <rect x="143" y="190" width="12" height="16" rx="5" className="i-skin" />
      <circle cx="152" cy="176" r="21" className="i-skin" />
      <path d="M131 176 Q127 152 152 151 Q176 152 173 170 Q162 162 150 165 Q140 168 137 184 Z" className="i-hair" />
      <path d="M152 190 Q162 197 172 186 Q170 196 160 199 Q152 199 152 190" className="i-hair" />
      <circle cx="166" cy="175" r="2" className="i-eye" />

      {/* desk */}
      <rect x="150" y="250" width="240" height="10" rx="3" className="i-desk" />
      <rect x="166" y="260" width="8" height="120" className="i-desk-leg" />
      <rect x="366" y="260" width="8" height="120" className="i-desk-leg" />

      {/* mug with steam */}
      <rect x="196" y="230" width="18" height="20" rx="3" className="i-mug" />
      <path d="M214 235 q8 0 8 6 q0 6 -8 6" className="i-mug-handle" />
      <path d="M201 224 q-4 -6 0 -12 q4 -6 0 -12" className="i-steam" />
      <path d="M209 224 q-4 -6 0 -12 q4 -6 0 -12" className="i-steam i-steam-2" />

      {/* keyboard + arm */}
      <rect x="226" y="245" width="54" height="5" rx="2" className="i-keyboard" />
      <path d="M156 222 L 188 256 L 240 246" className="i-limb i-arm" />
      <circle cx="243" cy="245" r="6" className="i-skin i-typing" />

      {/* monitor */}
      <rect x="306" y="226" width="10" height="24" className="i-stand" />
      <rect x="290" y="246" width="42" height="5" rx="2" className="i-stand" />
      <rect x="254" y="146" width="122" height="84" rx="7" className="i-monitor" />
      <rect x="261" y="153" width="108" height="70" rx="3" className="i-screen" />
      <g className="i-code">
        <rect x="268" y="161" width="34" height="5" rx="2" className="c1" style={{ animationDelay: "0s" }} />
        <rect x="306" y="161" width="22" height="5" rx="2" className="c2" style={{ animationDelay: ".2s" }} />
        <rect x="276" y="172" width="52" height="5" rx="2" className="c3" style={{ animationDelay: ".5s" }} />
        <rect x="276" y="183" width="28" height="5" rx="2" className="c2" style={{ animationDelay: ".8s" }} />
        <rect x="308" y="183" width="40" height="5" rx="2" className="c1" style={{ animationDelay: "1s" }} />
        <rect x="284" y="194" width="46" height="5" rx="2" className="c4" style={{ animationDelay: "1.3s" }} />
        <rect x="276" y="205" width="24" height="5" rx="2" className="c3" style={{ animationDelay: "1.6s" }} />
        <rect x="268" y="214" width="12" height="5" rx="2" className="c1" style={{ animationDelay: "1.9s" }} />
      </g>

      {/* cable monitor -> rack with flowing data */}
      <path id="cable" d="M376 200 C 392 200 392 236 410 236" className="i-cable" />
      <path d="M376 200 C 392 200 392 236 410 236" className="i-cable-flow" />

      {/* server rack */}
      <rect x="410" y="168" width="72" height="212" rx="7" className="i-rack" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="419" y={180 + i * 39} width="54" height="29" rx="4" className="i-unit" />
          <circle cx="429" cy={194.5 + i * 39} r="3.2" className="i-led" style={{ animationDelay: `${i * 0.37}s` }} />
          <circle cx="439" cy={194.5 + i * 39} r="3.2" className="i-led i-led-amber" style={{ animationDelay: `${i * 0.53 + 0.2}s` }} />
          <rect x="448" y={190 + i * 39} width="18" height="3" rx="1.5" className="i-slot" />
          <rect x="448" y={197 + i * 39} width="18" height="3" rx="1.5" className="i-slot" />
        </g>
      ))}
    </svg>
  );
}

export function MailIllustration() {
  return (
    <svg className="ill ill-mail" viewBox="0 0 400 320" role="img" aria-label="Illustration of a paper plane flying to an envelope">
      <ellipse cx="200" cy="292" rx="130" ry="9" className="i-shadow" />
      <path d="M40 90 C 120 20 220 40 250 120" className="i-trail" />
      <g className="i-plane">
        <path d="M0 0 L46 -18 L30 22 L20 8 Z" className="i-plane-body" />
        <path d="M20 8 L46 -18 L14 4 Z" className="i-plane-fold" />
        <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path="M40 90 C 120 20 220 40 250 120" />
      </g>
      <g className="i-float">
        <rect x="110" y="140" width="180" height="120" rx="12" className="i-envelope" />
        <path d="M110 152 L200 214 L290 152" className="i-envelope-flap" />
        <path d="M110 258 L176 198 M290 258 L224 198" className="i-envelope-line" />
        <circle cx="282" cy="146" r="16" className="i-badge" />
        <text x="282" y="152" textAnchor="middle" className="i-badge-text">1</text>
      </g>
      <g className="i-spark" style={{ animationDelay: "0s" }}><path d="M330 90 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" /></g>
      <g className="i-spark" style={{ animationDelay: ".8s" }}><path d="M70 200 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" /></g>
      <g className="i-spark" style={{ animationDelay: "1.6s" }}><path d="M340 230 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" /></g>
    </svg>
  );
}
