"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  aspectRatio?: string;
}

export function ParallaxImage({
  src,
  alt,
  className,
  priority = false,
  fill = true,
  sizes = "100vw",
  aspectRatio,
}: ParallaxImageProps) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill={fill}
        priority={priority}
        sizes={sizes}
        className="object-cover image-zoom"
      />
    </div>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {label && <p className="label-upper mb-4">{label}</p>}
      <h2 className="heading-section text-charcoal">{title}</h2>
      {description && (
        <p className="prose-luxury mt-6">{description}</p>
      )}
    </div>
  );
}
