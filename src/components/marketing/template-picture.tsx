import Image from "next/image";

/** A picture of the design's sample invitation. Retake it when the design changes. */
export function TemplatePicture({ templateKey }: { templateKey: string }) {
  return (
    <Image
      src={`/templates/${templateKey}.webp`}
      alt=""
      width={600}
      height={800}
      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
      className="aspect-[3/4] w-full object-cover object-top"
    />
  );
}
