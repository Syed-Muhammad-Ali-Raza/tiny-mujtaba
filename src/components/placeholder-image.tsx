import Image from "next/image";

type PlaceholderImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

export function PlaceholderImage({
  src,
  alt,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  className,
  priority = false,
}: PlaceholderImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      unoptimized={src.endsWith(".svg")}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
