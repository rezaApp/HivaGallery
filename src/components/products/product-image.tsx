import Image, { type ImageProps } from "next/image";
import backgrounds from "@/lib/product-image-backgrounds.json";
import { cn } from "@/lib/utils";

/** Continue each photo's background across the card without cropping it. */
export function ProductImage({ alt, className, style, ...props }: ImageProps) {
  const colors = backgrounds[props.src as keyof typeof backgrounds];

  return (
    <Image
      {...props}
      alt={alt}
      className={cn("object-contain", className)}
      style={{
        backgroundImage: colors
          ? `linear-gradient(to right, ${colors[0]}, ${colors[1]})`
          : undefined,
        ...style,
      }}
    />
  );
}
