// Static first version of the signature character (brief §3, §6 step 4).
// Layers are grouped and named so they can be animated later:
//   #head #eyes #arm-left #arm-right #body #prop
// Clothing uses --color-character so it follows the theme; skin and hair are fixed.
// Pass idPrefix when the character appears more than once on a page.

const SKIN = "#c98e63";
const SKIN_SHADE = "#b37a52";
const HAIR = "#2a1e17";
const INK = "#1b1410";

export default function Character({
  idPrefix = "",
  className,
  label = "Illustration of Lahiru at a laptop that is plugged into a client's system",
}: {
  idPrefix?: string;
  className?: string;
  label?: string;
}) {
  const id = (name: string) => `${idPrefix}${name}`;

  return (
    <svg viewBox="0 0 400 360" role="img" aria-labelledby={id("title")} className={className}>
      <title id={id("title")}>{label}</title>

      {/* soft glow behind the character (decorative) */}
      <circle cx="200" cy="200" r="150" fill="var(--color-accent)" opacity="0.07" />

      {/* desk */}
      <rect x="30" y="300" width="340" height="10" rx="5" fill="var(--color-surface)" />

      {/* hotel bell: a nod to the front-desk years */}
      <g aria-hidden="true">
        <rect x="58" y="296" width="52" height="5" rx="2.5" fill="var(--color-text-muted)" />
        <path d="M62 296 a22 22 0 0 1 44 0 Z" fill="var(--color-text-muted)" opacity="0.85" />
        <circle cx="84" cy="270" r="4" fill="var(--color-text-muted)" />
      </g>

      <g id={id("body")}>
        <rect x="181" y="200" width="20" height="30" rx="6" fill={SKIN_SHADE} />
        <path d="M116 300 C116 250 140 226 191 226 C242 226 266 250 266 300 Z" fill="var(--color-character)" />
        {/* collar */}
        <path d="M176 228 L191 246 L206 228" fill="none" stroke={INK} strokeOpacity="0.25" strokeWidth="3" strokeLinejoin="round" />
      </g>

      <g id={id("head")}>
        <circle cx="148" cy="170" r="9" fill={SKIN} />
        <circle cx="234" cy="170" r="9" fill={SKIN} />
        <ellipse cx="191" cy="166" rx="43" ry="48" fill={SKIN} />
        <path
          d="M146 162 C140 118 168 104 192 106 C224 108 242 128 236 164 C230 142 214 132 193 133 C172 134 156 144 146 162 Z"
          fill={HAIR}
        />
        {/* brows */}
        <path d="M168 157 Q175 152 182 156" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M200 156 Q207 152 214 157" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
        <g id={id("eyes")}>
          <circle cx="175" cy="171" r="4.5" fill={INK} />
          <circle cx="207" cy="171" r="4.5" fill={INK} />
        </g>
        <path d="M181 193 Q191 201 201 193" fill="none" stroke="#6b3a26" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* laptop, seen from behind */}
      <g aria-hidden="true">
        <rect x="136" y="244" width="110" height="58" rx="7" fill="var(--color-surface)" stroke="var(--color-border)" />
        <circle cx="191" cy="273" r="5" fill="var(--color-accent)" opacity="0.8" />
      </g>

      <g id={id("arm-left")}>
        <path d="M134 258 C122 282 134 300 152 302" fill="none" stroke="var(--color-character)" strokeWidth="20" strokeLinecap="round" />
        <circle cx="154" cy="301" r="9" fill={SKIN} />
      </g>
      <g id={id("arm-right")}>
        <path d="M248 258 C260 282 248 300 230 302" fill="none" stroke="var(--color-character)" strokeWidth="20" strokeLinecap="round" />
        <circle cx="228" cy="301" r="9" fill={SKIN} />
      </g>

      {/* the client's system, wired to the laptop */}
      <g id={id("prop")}>
        <path d="M246 290 C266 290 270 282 292 282" fill="none" stroke="var(--color-accent)" strokeWidth="3" strokeDasharray="6 6" />
        <rect x="292" y="226" width="58" height="76" rx="9" fill="var(--color-surface)" stroke="var(--color-accent)" strokeOpacity="0.6" />
        <rect x="302" y="240" width="38" height="6" rx="3" fill="var(--color-text-muted)" opacity="0.6" />
        <rect x="302" y="256" width="38" height="6" rx="3" fill="var(--color-text-muted)" opacity="0.6" />
        <rect x="302" y="272" width="38" height="6" rx="3" fill="var(--color-text-muted)" opacity="0.6" />
        <circle cx="336" cy="291" r="4" fill="var(--color-accent)" />
      </g>
    </svg>
  );
}
