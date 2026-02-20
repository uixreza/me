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
      } ${className || ""}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-70)]">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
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
