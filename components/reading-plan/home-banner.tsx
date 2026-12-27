import Image from "next/image";

// Banners da tela inicial, exibidos abaixo do header.
// Por enquanto mostra só o primeiro; a lista já fica pronta
// para virar carrossel quando houver mais de um banner.
const banners: {
  src: string;
  alt: string;
  width: number;
  height: number;
}[] = [];

export function HomeBanner() {
  const banner = banners[0];
  if (!banner) return null;

  return (
    <section aria-label="Banner" className="mt-6 overflow-hidden rounded-3xl">
      <Image
        src={banner.src}
        alt={banner.alt}
        width={banner.width}
        height={banner.height}
        priority
        className="h-auto w-full"
      />
    </section>
  );
}
