// Signature character, drawn from Lahiru's photo: swept-up hair, thin rectangular
// metal glasses with a double bridge, short beard, black blazer over a black shirt
// with white piping. Two-tone shading, light from the top left.
// Animatable layers: #head #eyes #arm-left #arm-right #body #prop
// Pass idPrefix when the character appears more than once on a page.

const C = {
  skin: "#b97f5c",
  skinShade: "#9c6646",
  skinLight: "#c99270",
  lip: "#8a5442",
  hair: "#1b1613",
  hairMid: "#2a221d",
  hairLight: "#3d3129",
  beard: "#231b17",
  frame: "#5b6069",
  blazer: "#1c1f26",
  blazerShade: "#14161b",
  lapel: "#272b34",
  shirt: "#0f1114",
  piping: "#e6edf7",
  lid: "#c4ccd6",
  lidLight: "#dfe5ec",
  lidShade: "#a9b2bd",
};

export default function Character({
  idPrefix = "",
  className,
  label = "Illustrated portrait of Lahiru Shiran working on a laptop",
}: {
  idPrefix?: string;
  className?: string;
  label?: string;
}) {
  const id = (name: string) => `${idPrefix}${name}`;

  return (
    <svg viewBox="0 0 480 460" role="img" aria-labelledby={id("title")} className={className}>
      <title id={id("title")}>{label}</title>
      <defs>
        <radialGradient id={id("glow")} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.18" />
          <stop offset="70%" stopColor="var(--color-accent)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("face-clip")}>
          <path d="M178 186 C178 138 204 112 240 112 C276 112 302 138 302 186 C302 236 285 272 262 287 C251 294 229 294 218 287 C195 272 178 236 178 186 Z" />
        </clipPath>
      </defs>

      {/* background glow + ring (decorative) */}
      <circle cx="240" cy="220" r="220" fill={`url(#${id("glow")})`} />
      <circle cx="240" cy="220" r="176" fill="none" stroke="var(--color-border)" strokeWidth="1.5" />

      <g id={id("body")}>
        {/* neck */}
        <path d="M212 268 L212 330 Q240 346 268 330 L268 268 Z" fill={C.skinShade} />
        {/* blazer */}
        <path d="M52 460 C58 384 104 340 174 324 L240 316 L306 324 C376 340 422 384 428 460 Z" fill={C.blazer} />
        <path d="M306 324 C376 340 422 384 428 460 L360 460 C356 410 336 366 300 340 Z" fill={C.blazerShade} />
        {/* shirt */}
        <path d="M204 320 L240 412 L276 320 Z" fill={C.shirt} />
        {/* collar with white piping */}
        <path d="M208 314 L228 350 L240 334 L234 316 Z" fill={C.shirt} />
        <path d="M272 314 L252 350 L240 334 L246 316 Z" fill={C.shirt} />
        {/* piping runs down each collar edge and along the placket (no join, so it doesn't read as a "W") */}
        <path d="M210 314 L227 348" fill="none" stroke={C.piping} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M270 314 L253 348" fill="none" stroke={C.piping} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M243 344 L243 420" stroke={C.piping} strokeWidth="1.6" opacity="0.85" />
        <circle cx="243" cy="372" r="2.6" fill={C.piping} />
        <circle cx="243" cy="398" r="2.6" fill={C.piping} />
        {/* lapels */}
        <path d="M182 322 L206 320 L238 418 L214 402 L196 356 L174 340 Z" fill={C.lapel} />
        <path d="M298 322 L274 320 L242 418 L266 402 L284 356 L306 340 Z" fill={C.lapel} />
        <path d="M196 356 L174 340" stroke={C.blazerShade} strokeWidth="2" />
        <path d="M284 356 L306 340" stroke={C.blazerShade} strokeWidth="2" />
      </g>

      <g id={id("head")}>
        {/* ears */}
        <ellipse cx="179" cy="204" rx="11" ry="18" fill={C.skin} />
        <ellipse cx="301" cy="204" rx="11" ry="18" fill={C.skinShade} />
        <path d="M176 196 Q182 204 177 214" fill="none" stroke={C.skinShade} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M304 196 Q298 204 303 214" fill="none" stroke="#86553a" strokeWidth="2.5" strokeLinecap="round" />

        {/* face */}
        <path
          d="M178 186 C178 138 204 112 240 112 C276 112 302 138 302 186 C302 236 285 272 262 287 C251 294 229 294 218 287 C195 272 178 236 178 186 Z"
          fill={C.skin}
        />
        <g clipPath={`url(#${id("face-clip")})`}>
          {/* shading on the right side, highlight on the left cheek */}
          <path d="M262 112 C300 130 312 190 296 240 C286 270 268 288 250 296 L320 300 L320 100 Z" fill={C.skinShade} opacity="0.55" />
          <ellipse cx="208" cy="222" rx="16" ry="10" fill={C.skinLight} opacity="0.5" />
          {/* beard */}
          <path
            d="M176 200 C178 246 200 284 228 294 C236 297 244 297 252 294 C280 284 302 246 304 200 C298 234 284 250 272 254 C262 246 250 243 240 245 C230 243 218 246 208 254 C196 250 182 234 176 200 Z"
            fill={C.beard}
            opacity="0.8"
          />
          {/* stubble edge (softens the beard line) */}
          <path d="M186 228 C196 246 206 252 212 254" fill="none" stroke={C.beard} strokeWidth="6" opacity="0.35" strokeLinecap="round" />
          <path d="M294 228 C284 246 274 252 268 254" fill="none" stroke={C.beard} strokeWidth="6" opacity="0.35" strokeLinecap="round" />
        </g>

        {/* moustache + mouth */}
        <path d="M214 251 C224 241 235 243 240 247 C245 243 256 241 266 251 C257 255 247 253 240 252 C233 253 223 255 214 251 Z" fill={C.hair} />
        <path d="M226 262 Q240 270 254 262 Q240 266 226 262 Z" fill={C.lip} />
        <path d="M228 263 Q240 268 252 263" fill="none" stroke="#5e3326" strokeWidth="1.6" strokeLinecap="round" />

        {/* nose */}
        <path d="M241 196 C240 212 235 226 233 232 C236 238 244 239 249 235" fill="none" stroke={C.skinShade} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M246 214 C250 224 252 230 249 235" fill="none" stroke="#8e5a3d" strokeWidth="2" opacity="0.6" strokeLinecap="round" />

        {/* brows */}
        <path d="M196 178 C205 171 218 170 229 175 L228 181 C218 177 206 178 197 184 Z" fill={C.hair} />
        <path d="M284 178 C275 171 262 170 251 175 L252 181 C262 177 274 178 283 184 Z" fill={C.hair} />

        <g id={id("eyes")}>
          <ellipse cx="214" cy="198" rx="8.5" ry="5.2" fill="#f3ebe3" />
          <ellipse cx="266" cy="198" rx="8.5" ry="5.2" fill="#f3ebe3" />
          <circle cx="215" cy="198" r="4.6" fill="#2a1d16" />
          <circle cx="267" cy="198" r="4.6" fill="#2a1d16" />
          <circle cx="216.6" cy="196.4" r="1.4" fill="#fff" />
          <circle cx="268.6" cy="196.4" r="1.4" fill="#fff" />
          <path d="M205 194 Q214 189 223 194" fill="none" stroke={C.hair} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M257 194 Q266 189 275 194" fill="none" stroke={C.hair} strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* glasses: thin metal rectangles, double bridge */}
        <g fill="none" stroke={C.frame} strokeWidth="2.4" strokeLinejoin="round">
          <rect x="191" y="183" width="45" height="31" rx="6" fill="#ffffff" fillOpacity="0.06" />
          <rect x="244" y="183" width="45" height="31" rx="6" fill="#ffffff" fillOpacity="0.06" />
          <path d="M236 192 Q240 188 244 192" />
          <path d="M232 184 L248 184" />
          <path d="M191 190 L180 194" />
          <path d="M289 190 L300 194" />
        </g>
        <path d="M198 206 L212 188" stroke="#fff" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M251 206 L265 188" stroke="#fff" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />

        {/* hair: short sides, swept-up textured top */}
        <path d="M178 198 C172 160 178 128 200 110 C218 96 246 92 270 98 C294 106 308 128 304 166 C303 180 302 190 300 198 C296 172 288 156 276 148 C258 138 224 138 206 148 C192 158 184 174 180 198 Z" fill={C.hair} />
        {/* broad swept-up quiff: wide across the head, lifted at the front */}
        <path d="M180 150 C180 112 204 90 236 86 C262 82 290 90 302 112 C308 124 308 138 304 152 C298 138 288 128 276 124 C280 132 280 138 278 142 C268 130 254 124 238 124 C242 130 242 136 240 140 C228 130 210 130 198 138 C190 142 184 146 180 150 Z" fill={C.hairMid} />
        <path d="M196 118 C212 98 240 92 266 96" fill="none" stroke={C.hairLight} strokeWidth="3" strokeLinecap="round" />
        <path d="M220 104 C242 98 268 102 288 114" fill="none" stroke={C.hairLight} strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        <path d="M204 130 C220 118 240 114 258 118" fill="none" stroke={C.hairLight} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        {/* faded sides */}
        <path d="M180 196 C178 180 180 166 186 156 L190 176 Z" fill={C.hairMid} opacity="0.8" />
        <path d="M300 196 C302 180 300 166 294 156 L290 176 Z" fill={C.hairMid} opacity="0.8" />
      </g>

      {/* sleeves resting on the desk, behind the laptop */}
      <g id={id("arm-left")}>
        <path d="M70 460 C78 418 102 392 136 384 L156 430 L134 460 Z" fill={C.blazer} />
      </g>
      <g id={id("arm-right")}>
        <path d="M410 460 C402 418 378 392 344 384 L324 430 L346 460 Z" fill={C.blazerShade} />
      </g>

      {/* laptop, seen from behind */}
      <g id={id("prop")}>
        <path d="M116 372 Q116 362 126 362 L354 362 Q364 362 364 372 L364 460 L116 460 Z" fill={C.lid} />
        <path d="M126 362 L354 362 Q364 362 364 372 L364 378 L116 378 L116 372 Q116 362 126 362 Z" fill={C.lidLight} />
        <path d="M300 362 L354 362 Q364 362 364 372 L364 460 L320 460 Z" fill={C.lidShade} opacity="0.5" />
        {/* sticker in the character accent colour */}
        <rect x="214" y="398" width="52" height="34" rx="9" fill="var(--color-character)" />
        <path d="M232 407 L224 415 L232 423 M248 407 L256 415 L248 423" fill="none" stroke="#3b2410" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
