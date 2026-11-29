import type { Metadata } from "next";
import Image from "next/image";
import { BLOCKS, PHOTO_SIZES, type Block } from "./content";

const TITLE = "Socha sv. Panny Marie Jindřišské";
const DESCRIPTION = "Jak vznikala a byla vztyčena socha u kapličky na Jindřišské.";
const URL = "https://www.adamkrenc.cz/socha";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    locale: "cs_CZ",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/socha/28.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/socha/28.jpg"],
  },
  // Reachable by link/QR only; the page shows private people.
  robots: { index: false, follow: false },
};

export default function SochaPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-8 text-neutral-900 sm:py-12">
      <article className="mx-auto max-w-2xl space-y-5 text-base leading-relaxed break-words">
        <h1 className="text-center text-2xl font-semibold sm:text-3xl">{TITLE}</h1>
        {BLOCKS.map((block, i) => (
          <BlockView key={i} block={block} priority={i === 0} />
        ))}
      </article>
    </main>
  );
}

function BlockView({ block, priority }: { block: Block; priority: boolean }) {
  if ("date" in block) return <h2 className="pt-4 font-semibold">{block.date}</h2>;
  if ("text" in block) return <p>{block.text}</p>;
  if ("list" in block) {
    return (
      <ul className="space-y-1">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  const count = block.photos.length;
  const grid = count === 3 ? "grid-cols-3" : count === 2 ? "grid-cols-2" : "grid-cols-1";

  return (
    <div className={`grid items-start gap-2 ${grid}`}>
      {block.photos.map((id) => {
        const [width, height] = PHOTO_SIZES[id];
        const src = `/images/socha/${String(id).padStart(2, "0")}.jpg`;
        return (
          // Tap opens the full-size photo so it can be zoomed on a phone.
          <a key={id} href={src}>
            <Image
              src={src}
              alt={`${TITLE} – fotografie ${id}`}
              width={width}
              height={height}
              sizes={`(max-width: 704px) ${Math.round(100 / count)}vw, ${Math.round(672 / count)}px`}
              priority={priority}
              className="h-auto w-full"
            />
          </a>
        );
      })}
    </div>
  );
}
