import { useId } from "react";
import type { GarmentType } from "@/lib/products";

type GarmentArtProps = {
  type: GarmentType;
  color: string;
  bg: string;
  label: string;
  colorName: string;
  className?: string;
};

function isDark(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.52;
}

const TROUSER_BODY =
  "M138 140 L150 430 L192 430 L200 264 L208 430 L250 430 L262 140 Z";

/**
 * Flat, editorial garment illustrations used across the storefront.
 * Inline SVG keeps colours swappable and the art crisp at any size.
 */
export default function GarmentArt({
  type,
  color,
  bg,
  label,
  colorName,
  className,
}: GarmentArtProps) {
  const rawId = useId();
  const uid = `garment-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const dark = isDark(color);
  const line = dark ? "rgba(255,255,255,0.24)" : "rgba(27,25,20,0.2)";
  const soft = dark ? "rgba(255,255,255,0.12)" : "rgba(27,25,20,0.1)";
  const shadowStyle = {
    filter: "drop-shadow(0 18px 22px rgba(24,18,8,0.16))",
  };

  const garment = (() => {
    switch (type) {
      case "tee":
        return (
          <>
            <path
              d="M150 122 L182 106 C192 124 208 124 218 106 L250 122 L304 164 L274 206 L252 190 L252 390 C220 400 180 400 148 390 L148 190 L126 206 L96 164 Z"
              fill={color}
            />
            <path
              d="M182 106 C192 128 208 128 218 106"
              fill="none"
              stroke={line}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M188 116 C195 126 205 126 212 116"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path d="M126 198 L146 183 M274 198 L254 183" stroke={line} strokeWidth="1.8" />
            <path
              d="M148 380 C180 390 220 390 252 380"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
            />
            <path
              d="M204 228 L232 228 L232 262 L204 262"
              fill="none"
              stroke={line}
              strokeWidth="1.2"
              opacity="0.55"
            />
          </>
        );
      case "crewneck":
        return (
          <>
            <path
              d="M150 118 L184 102 C193 122 207 122 216 102 L250 118 L304 170 L296 356 L258 350 L252 250 L252 392 C220 402 180 402 148 392 L148 250 L142 350 L104 356 L96 170 Z"
              fill={color}
            />
            <path
              d="M184 104 C193 124 207 124 216 104"
              fill="none"
              stroke={line}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M190 114 C196 124 204 124 210 114"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path d="M295 344 L259 338 M105 344 L141 338" stroke={line} strokeWidth="2" />
            <path
              d="M152 380 C182 388 218 388 248 380"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
            />
            <path
              d="M166 385 L166 395 M178 388 L178 398 M190 389 L190 400 M202 390 L202 401 M214 390 L214 401 M226 389 L226 400 M238 387 L238 398 M250 383 L250 394"
              stroke={soft}
              strokeWidth="2"
            />
          </>
        );
      case "shirt":
        return (
          <>
            <path
              d="M150 118 L184 104 L200 128 L216 104 L250 118 L304 170 L296 356 L258 350 L252 250 L252 396 C220 406 180 406 148 396 L148 250 L142 350 L104 356 L96 170 Z"
              fill={color}
            />
            <path
              d="M184 104 L200 130 L191 97 Z"
              fill={color}
              stroke={line}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M216 104 L200 130 L209 97 Z"
              fill={color}
              stroke={line}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M200 132 L200 396" stroke={line} strokeWidth="1.5" />
            {[160, 205, 250, 295, 340].map((y) => (
              <circle key={y} cx="200" cy={y} r="3" fill={line} />
            ))}
            <path
              d="M160 196 L188 196 L188 236 L174 246 L160 236 Z"
              fill="rgba(0,0,0,0.05)"
              stroke={line}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M160 208 L188 208" stroke={line} strokeWidth="1.5" />
            <path d="M295 344 L259 338 M105 344 L141 338" stroke={line} strokeWidth="2" />
            <path
              d="M150 386 C182 396 218 396 250 386"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
            />
          </>
        );
      case "trouser":
        return (
          <>
            <path d={TROUSER_BODY} fill={color} />
            <path
              d="M171 200 L175 420 M229 200 L225 420"
              stroke={soft}
              strokeWidth="1.5"
            />
            <path
              d="M147 152 C158 166 170 166 178 152 M253 152 C242 166 230 166 222 152"
              fill="none"
              stroke={line}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M200 146 L200 190 C200 200 208 204 214 196"
              fill="none"
              stroke={line}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path d="M150 420 L192 420 M208 420 L250 420" stroke={line} strokeWidth="1.8" />
            <rect
              x="138"
              y="110"
              width="124"
              height="34"
              rx="3"
              fill={color}
              stroke={line}
              strokeWidth="1.8"
            />
            <path d="M138 132 L262 132" stroke={line} strokeWidth="1.5" />
            <path
              d="M156 110 L156 146 M200 110 L200 146 M244 110 L244 146"
              stroke={line}
              strokeWidth="3"
              opacity="0.55"
            />
          </>
        );
      case "denim": {
        const stitch = dark ? "rgba(255,255,255,0.45)" : "#b8874b";
        return (
          <>
            <path d={TROUSER_BODY} fill={color} />
            <path
              d="M171 200 L175 420 M229 200 L225 420"
              stroke={soft}
              strokeWidth="1.5"
            />
            <path
              d="M144 152 L156 426 M256 152 L244 426"
              stroke={stitch}
              strokeWidth="1.3"
              strokeDasharray="5 4"
              opacity="0.9"
            />
            <path
              d="M147 152 C158 168 172 168 182 152 M253 152 C242 168 228 168 218 152"
              fill="none"
              stroke={stitch}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M152 156 C160 166 170 166 178 156 M248 156 C240 166 230 166 222 156"
              fill="none"
              stroke={stitch}
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
            />
            <path
              d="M224 152 L244 152 L242 172 L228 172 Z"
              fill="none"
              stroke={stitch}
              strokeWidth="1.2"
              strokeDasharray="3 2.5"
            />
            <circle cx="149" cy="170" r="2.4" fill={stitch} />
            <circle cx="251" cy="170" r="2.4" fill={stitch} />
            <path
              d="M200 146 L200 192 C200 202 208 206 214 198"
              fill="none"
              stroke={stitch}
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <path
              d="M192 284 L194 420 M208 284 L206 420"
              stroke={stitch}
              strokeWidth="1.2"
              strokeDasharray="5 4"
              opacity="0.85"
            />
            <path
              d="M152 416 L191 416 M209 416 L248 416"
              stroke={stitch}
              strokeWidth="1.3"
              strokeDasharray="4 3"
            />
            <rect
              x="138"
              y="110"
              width="124"
              height="34"
              rx="3"
              fill={color}
              stroke={line}
              strokeWidth="1.8"
            />
            <path d="M138 131 L262 131" stroke={stitch} strokeWidth="1.2" strokeDasharray="5 4" />
            <path
              d="M156 110 L156 146 M200 110 L200 146 M244 110 L244 146"
              stroke={line}
              strokeWidth="3"
              opacity="0.5"
            />
          </>
        );
      }
      case "jacket":
        return (
          <>
            <path
              d="M150 116 L184 102 L200 122 L216 102 L250 116 L304 170 L296 356 L258 350 L252 250 L252 398 C220 408 180 408 148 398 L148 250 L142 350 L104 356 L96 170 Z"
              fill={color}
            />
            <path
              d="M184 102 L198 128 L189 95 Z M216 102 L202 128 L211 95 Z"
              fill={color}
              stroke={line}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M200 128 L200 398" stroke={line} strokeWidth="2" />
            <rect x="195" y="226" width="10" height="22" rx="4" fill={line} />
            <path
              d="M158 282 L158 322 L186 322 L186 294 Z M242 282 L242 322 L214 322 L214 294 Z"
              fill="rgba(0,0,0,0.05)"
              stroke={line}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M160 190 L188 190 L188 202 L174 208 L160 202 Z"
              fill="rgba(0,0,0,0.05)"
              stroke={line}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M295 344 L259 338 M105 344 L141 338" stroke={line} strokeWidth="2" />
            <path
              d="M152 384 C182 392 218 392 248 384"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
            />
            <path
              d="M166 389 L166 400 M180 392 L180 403 M194 393 L194 405 M208 393 L208 405 M222 392 L222 403 M236 390 L236 401"
              stroke={soft}
              strokeWidth="2"
            />
          </>
        );
      case "knit": {
        const body =
          "M148 116 L184 102 C193 122 207 122 216 102 L252 116 L306 170 L298 358 L258 350 L252 250 L252 394 C220 404 180 404 148 394 L148 250 L142 352 L102 358 L94 170 Z";
        return (
          <>
            <clipPath id={`${uid}-clip`}>
              <path d={body} />
            </clipPath>
            <path d={body} fill={color} />
            <g clipPath={`url(#${uid}-clip)`}>
              {Array.from({ length: 16 }, (_, i) => 92 + i * 14).map((x) => (
                <path key={`v-${x}`} d={`M${x} 90 L${x} 420`} stroke={line} strokeWidth="1.2" />
              ))}
              {Array.from({ length: 13 }, (_, i) => 130 + i * 22).map((y) => (
                <path key={`h-${y}`} d={`M90 ${y} L310 ${y}`} stroke={line} strokeWidth="0.8" opacity="0.55" />
              ))}
            </g>
            <path
              d="M184 104 C193 126 207 126 216 104"
              fill="none"
              stroke={line}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M188 118 C195 132 205 132 212 118"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path d="M296 344 L258 336 M104 344 L142 336" stroke={line} strokeWidth="3" />
            <path
              d="M150 378 C182 386 218 386 250 378 L250 396 C218 406 182 406 150 396 Z"
              fill={color}
              stroke={line}
              strokeWidth="1.4"
            />
            <path
              d="M164 384 L164 398 M178 386 L178 401 M192 388 L192 403 M206 388 L206 403 M220 387 L220 402 M234 385 L234 400"
              stroke={line}
              strokeWidth="1.2"
            />
          </>
        );
      }
      case "beanie":
        return (
          <>
            <path
              d="M122 302 C122 198 158 144 200 144 C242 144 278 198 278 302 Z"
              fill={color}
            />
            <path
              d="M158 178 C176 158 224 158 242 178"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.8"
            />
            <clipPath id={`${uid}-clip`}>
              <rect x="108" y="292" width="184" height="50" rx="16" />
            </clipPath>
            <rect
              x="108"
              y="292"
              width="184"
              height="50"
              rx="16"
              fill={color}
              stroke={line}
              strokeWidth="1.6"
            />
            <g clipPath={`url(#${uid}-clip)`}>
              {Array.from({ length: 19 }, (_, i) => 114 + i * 10).map((x) => (
                <path key={x} d={`M${x} 292 L${x} 342`} stroke={line} strokeWidth="1.4" />
              ))}
            </g>
            <path d="M116 306 L284 306" stroke={line} strokeWidth="1.2" opacity="0.7" />
          </>
        );
      case "tote":
        return (
          <>
            <path
              d="M152 214 C152 152 174 132 200 132 C226 132 248 152 248 214"
              fill="none"
              stroke={color}
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M152 214 C152 152 174 132 200 132 C226 132 248 152 248 214"
              fill="none"
              stroke={line}
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
              transform="translate(0, -4)"
            />
            <path
              d="M116 204 L284 204 L272 424 L128 424 Z"
              fill={color}
            />
            <path d="M118 220 L282 220" stroke={line} strokeWidth="1.8" />
            <path
              d="M122 229 L278 229 M127 238 L135 412 M273 238 L265 412 M134 414 L266 414"
              stroke={line}
              strokeWidth="1.3"
              strokeDasharray="5 4"
            />
            <rect x="143" y="198" width="18" height="12" rx="2" fill={line} opacity="0.75" />
            <rect x="239" y="198" width="18" height="12" rx="2" fill={line} opacity="0.75" />
            <rect
              x="183"
              y="254"
              width="34"
              height="24"
              rx="2"
              fill="rgba(0,0,0,0.12)"
              stroke={line}
              strokeWidth="1"
            />
            <path d="M192 266 L200 260 L208 266 L200 272 Z" fill="none" stroke={line} strokeWidth="1.5" />
          </>
        );
    }
  })();

  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label={`${label} in ${colorName}`}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="500" fill={bg} />
      <path
        d="M86 436 L86 250 C86 142 148 82 200 82 C252 82 314 142 314 250 L314 436 Z"
        fill="#ffffff"
        opacity="0.24"
      />
      <circle cx="324" cy="96" r="42" fill="#ffffff" opacity="0.14" />
      <g style={shadowStyle}>{garment}</g>
      <ellipse cx="200" cy="448" rx="108" ry="12" fill="#000" opacity="0.07" />
    </svg>
  );
}
