import { PRESS_QUOTES } from "../data/catalog";

export function LookbookMarquee() {
  const repeated = [...PRESS_QUOTES, ...PRESS_QUOTES];

  return (
    <section
      aria-label="Press mentions"
      className="border-y border-black/[0.07] bg-[#F4F3EF] py-12 overflow-hidden"
    >
      <div className="animate-marquee gap-14 px-7">
        {repeated.map((item, idx) => (
          <figure
            key={`${item.source}-${idx}`}
            className="flex w-[320px] sm:w-[390px] shrink-0 flex-col justify-between gap-3 border-r border-black/[0.08] pr-12"
          >
            <blockquote className="font-serif-editorial text-[24px] leading-snug text-[#171614]">
              “{item.quote}”
            </blockquote>
            <figcaption className="text-[11px] font-semibold tracking-[0.18em] text-[#6C6A65]">
              {item.source}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
