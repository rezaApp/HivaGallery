import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

export function ProductImage({ alt, className, ...props }: ImageProps) {
  return (
    <Image {...props} alt={alt} className={cn("object-contain", className)} />
  );
}
