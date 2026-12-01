"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

const posters = [
  { src: "/image/posters/06_poster.webp", label: "第6回 和太鼓「早春の陣」", date: "2007年3月3日" },
  { src: "/image/posters/07_poster.webp", label: "第7回 和太鼓「早春の陣」", date: "2008年3月8日" },
  { src: "/image/posters/08_poster.webp", label: "第8回 和太鼓「早春の陣」", date: "2009年3月7日" },
  { src: "/image/posters/09_poster.webp", label: "第9回 和太鼓「早春の陣」", date: "2010年3月6日" },
  { src: "/image/posters/10_poster.webp", label: "第10回 和太鼓「早春の陣」", date: "2011年3月6日" },
  { src: "/image/posters/11_poster.webp", label: "第11回 和太鼓「早春の陣」", date: "2012年3月3日" },
  { src: "/image/posters/12_poster.webp", label: "第12回 和太鼓「早春の陣」", date: "2013年3月9日" },
  { src: "/image/posters/13_poster.webp", label: "第13回 和太鼓「早春の陣」", date: "2014年3月1日" },
  { src: "/image/posters/14_poster.webp", label: "第14回 和太鼓「早春の陣」", date: "2015年3月1日" },
  { src: "/image/posters/15_poster.webp", label: "第15回 和太鼓「早春の陣」", date: "2016年2月27日" },
  { src: "/image/posters/16_poster.webp", label: "第16回 和太鼓「早春の陣」", date: "2017年3月5日" },
  { src: "/image/posters/17_poster.webp", label: "第17回 和太鼓「早春の陣」", date: "2018年2月28日" },
  { src: "/image/posters/18_poster.webp", label: "第18回 和太鼓「早春の陣」", date: "2019年3月3日" },
  { src: "/image/posters/19_poster.webp", label: "第19回 和太鼓「早春の陣」（online）", date: "2020年3月1日" },
  { src: "/image/posters/23_poster.webp", label: "第23回 和太鼓「早春の陣」", date: "2024年3月3日" },
  { src: "/image/posters/24_poster.webp", label: "第24回 和太鼓「早春の陣」", date: "2025年3月9日" },
  { src: "/image/posters/25_poster.webp", label: "第25回 和太鼓「早春の陣」", date: "2026年3月8日" },
  { src: "/image/posters/26_poster.webp", label: "第26回 和太鼓「早春の陣」", date: "2027年2月28日" },
];

const sortedPosters = [...posters].reverse();

function Keep({ children }: { children: ReactNode }) {
  return <span className="inline-block">{children}</span>;
}

export function History() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: false,
      align: "center",
      startIndex: 4,
    },
    [
      Autoplay({
        delay: 2000,
        playOnInit: false,
        stopOnMouseEnter: true,
        stopOnInteraction: false,
      }),
    ]
  );

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!emblaApi || !carousel) return;

    const autoplay = emblaApi.plugins().autoplay;

    if (!autoplay) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          autoplay.play();
        } else {
          autoplay.stop();
        }
      },
      {
        threshold: 0,
      }
    );

    observer.observe(carousel);

    return () => {
      observer.disconnect();
      autoplay.stop();
    };
  }, [emblaApi]);

  return (
    <section id="history" className="bg-[#f7f5f5] py-20">
      <div className="max-w-9/10 mx-auto bg-gradient-to-b from-[#b71e39] via-[#d65a74] to-[#f7f5f5]">
        <div className="grid md:grid-cols-[260px_1fr] gap-12 md:gap-20 mb-10 pt-2 pl-2 md:pt-15 md:pl-20">
        <h2 className="text-[#cccccc] text-4xl md:text-5xl leading-[1.6] tracking-[0.18em]">
          和太鼓<br />
          早春の陣<br />
          の歴史
        </h2>

        <div className="text-[#cccccc] text-sm md:text-base leading-[2.2] tracking-[0.08em] pt-4">
          <p>
            <Keep>和太鼓「早春の陣」は、</Keep>
            <Keep>2000年に長岡の和太鼓団体である、</Keep>
            <Keep>悠久太鼓愛好会鶴亀会と</Keep>
            <Keep>輪太鼓衆転太鼓舞が</Keep>
            <Keep>中心となって立ち上がった</Keep>
            <Keep>和太鼓演奏会です。</Keep>
            <Keep>以降、毎年春 </Keep>
            <Keep>（2月下旬から3月初旬）に</Keep>
            <Keep>かけて開催されており、</Keep>
            <Keep>2026年には第25回を迎えました。</Keep>
            <Keep>コロナ禍の影響で一時は</Keep>
            <Keep>開催を見送りましたが、</Keep>
            <Keep>今でも長岡の和太鼓を</Keep>
            <Keep>知っていただくための</Keep>
            <Keep>イベントを目指し、</Keep>
            <Keep>開催しております。</Keep>
          </p>
        </div>
      </div>

      {/* 過去のポスター */}
      <div
          ref={carouselRef}
          className="relative px-8 md:px-15"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 px-6 py-10 overflow-visible">

              {sortedPosters.map((poster) => (
                <div
                  key={poster.src}
                  className="flex-shrink-0 w-[250px]"
                >
                  <div
                    className="
                      group flex flex-col items-center
                      transition-transform duration-300
                      hover:scale-110 hover:-translate-y-2
                      relative hover:z-10
                    "
                  >
                    <div className="relative h-[350px] w-[250px]">
                      <Image
                        src={poster.src}
                        alt={poster.label}
                        fill
                        sizes="250px"
                        loading="lazy"
                        className="
                          object-contain rounded-lg shadow-lg
                          transition-shadow duration-300
                          group-hover:shadow-2xl
                        "
                      />
                    </div>

                    <p className="text-black text-sm mt-2 text-center">
                      {poster.label}

                      {poster.date && (
                        <>
                          <br />
                          <span className="text-xs text-black">
                            （{poster.date}）
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>

          {/* 前のポスター */}
          <button
            type="button"
            aria-label="前のポスター"
            onClick={() => emblaApi?.scrollPrev()}
            className="
              absolute left-0 top-1/2 -translate-y-1/2
              bg-black/50 text-white px-3 py-2 rounded-full
            "
          >
            ←
          </button>

          {/* 次のポスター */}
          <button
            type="button"
            aria-label="次のポスター"
            onClick={() => emblaApi?.scrollNext()}
            className="
              absolute right-0 top-1/2 -translate-y-1/2
              bg-black/50 text-white px-3 py-2 rounded-full
            "
          >
            →
          </button>

        </div>
      </div>
    </section>
  );
}