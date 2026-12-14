import { cn } from "@/lib/utils";

const LOGO_URL = "/images/logo/hivaLogo.png";
const FILTER_ID = "hiva-gold-emboss";

interface GoldLogoProps {
  className?: string;
  label?: string;
}

/**
 * The HIVA logo rendered as raised, polished gold. The PNG masks a metallic
 * gradient; an SVG lighting filter bevels its edges (light from the top
 * start corner, like an embossed badge) and a layered drop shadow lifts it
 * off the background. Size it with width utilities — the aspect ratio
 * follows the artwork.
 */
export function GoldLogo({ className, label = "HIVA" }: GoldLogoProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("aspect-[676/621]", className)}
      style={{
        filter: `url(#${FILTER_ID}) drop-shadow(0 1px 0 rgba(60,34,0,0.9)) drop-shadow(0 6px 5px rgba(0,0,0,0.45)) drop-shadow(0 16px 18px rgba(0,0,0,0.4))`,
      }}
    >
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden
        focusable="false"
      >
        <filter
          id={FILTER_ID}
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="bump" />
          <feDiffuseLighting
            in="bump"
            surfaceScale="6"
            diffuseConstant="1.15"
            lightingColor="#ffffff"
            result="diffuse"
          >
            <feDistantLight azimuth="225" elevation="50" />
          </feDiffuseLighting>
          <feComposite
            in="SourceGraphic"
            in2="diffuse"
            operator="arithmetic"
            k1="1.25"
            k2="0"
            k3="0"
            k4="0"
            result="shaded"
          />
          <feSpecularLighting
            in="bump"
            surfaceScale="6"
            specularConstant="1.2"
            specularExponent="22"
            lightingColor="#fff4cf"
            result="specular"
          >
            <feDistantLight azimuth="225" elevation="45" />
          </feSpecularLighting>
          <feComposite
            in="specular"
            in2="SourceAlpha"
            operator="in"
            result="specularIn"
          />
          <feComposite
            in="shaded"
            in2="specularIn"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.9"
            k4="0"
          />
        </filter>
      </svg>
      <div
        className="size-full bg-[linear-gradient(135deg,#6e4c0c_0%,#b98a26_20%,#f6d98a_38%,#b58420_56%,#e2b94f_76%,#6e4c0c_100%)]"
        style={{
          maskImage: `url(${LOGO_URL})`,
          WebkitMaskImage: `url(${LOGO_URL})`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
    </div>
  );
}
