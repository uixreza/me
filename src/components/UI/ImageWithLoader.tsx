"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
};

export default function ImageWithLoader({
  src,
  alt,
  width,
  height,
  className,
  priority,
}: Props) {
  const [loading, setLoading] = useState(true);

  return (
    <div
      className={`relative ${width ? `w-[${width}px]` : "w-full"} ${
        height ? `h-[${height}px]` : "h-full"
      } ${className || ""}`}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-70)]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-accent"></div>
        </div>
      )}
      <Image
        src={src !== "" ? src : "/assets/img/placeholder.png"}
        alt={alt}
        fill
        className={`object-cover transition-opacity duration-500 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
        onLoadingComplete={() => setLoading(false)}
        priority={priority}
      />
    </div>
  );
}
