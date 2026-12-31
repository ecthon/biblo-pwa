import Image from "next/image";

// Banners da tela inicial, exibidos abaixo do header.
// Por enquanto mostra só o primeiro; a lista já fica pronta
// para virar carrossel quando houver mais de um banner.
const banners = [
  {
    src: "/banners/banner-ano-novo.svg",
    alt: "Feliz Ano Novo 2027! Até aqui nos ajudou o Senhor. 1 Samuel 7:12",
    width: 960,
    height: 347,
  },
];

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
