"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

// PC用画像
import hero1 from "@/public/image/heros/hero_01.webp";
import hero2 from "@/public/image/heros/hero_02.webp";
import hero3 from "@/public/image/heros/hero_03.webp";
import hero4 from "@/public/image/heros/hero_04.webp";

// スマートフォン用画像
import hero1Mobile from "@/public/image/heros/hero_01_mobile.webp";
import hero2Mobile from "@/public/image/heros/hero_02_mobile.webp";
import hero3Mobile from "@/public/image/heros/hero_03_mobile.webp";
import hero4Mobile from "@/public/image/heros/hero_04_mobile.webp";

const heroImages = [
  { desktop: hero1, mobile: hero1Mobile },
  { desktop: hero2, mobile: hero2Mobile },
  { desktop: hero3, mobile: hero3Mobile },
  { desktop: hero4, mobile: hero4Mobile },
];

const heroImageProps = heroImages.map((image) => {
  const { props: desktopProps } = getImageProps({
    src: image.desktop,
    alt: "",
    fill: true,
    sizes: "100vw",
    quality: 75,
  });

  return {
    desktopProps,
    mobileSrc: image.mobile.src,
  };
});
const chars = ["和", "太", "鼓", "早", "春", "の", "陣"];

const SLIDE_DURATION = 5000;
const TITLE_DELAY = 300;
const CHAR_DELAY = 300;

export function Hero() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  const [current, setCurrent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [titleReady, setTitleReady] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);

  // Heroの表示範囲を監視
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0,
      }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  // Openingの終了を確認
  useEffect(() => {
    const handleOpeningComplete = () => {
      setTitleReady(true);
    };

    window.addEventListener(
      "opening-complete",
      handleOpeningComplete
    );

    // すでにOpeningが終了している場合
    if (
      document.documentElement.dataset.openingComplete === "true"
    ) {
      handleOpeningComplete();
    }

    return () => {
      window.removeEventListener(
        "opening-complete",
        handleOpeningComplete
      );
    };
  }, []);

  // 背景画像のスライドショー
  useEffect(() => {
    if (!isVisible) return;

    const timer = setInterval(() => {
      setCurrent(
        (prev) => (prev + 1) % heroImages.length
      );
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [isVisible]);

  // タイトルを1文字ずつ表示
  useEffect(() => {
    if (!titleReady) return;

    const timers = chars.map((_, index) =>
      setTimeout(() => {
        setVisibleCount(index + 1);
      }, TITLE_DELAY + index * CHAR_DELAY)
    );

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [titleReady]);

  return (
    <div
      ref={heroRef}
      id="home"
      className="relative h-screen overflow-hidden"
    >
      {/* 背景スライドショー */}
      <div className="absolute inset-0">
        {heroImageProps.map((image, index) => (
          <picture key={index}>
            {/* スマートフォン用 */}
            <source
              media="(max-width: 767px)"
              srcSet={image.mobileSrc}
            />

            {/* PC・タブレット用 */}
            <img
              {...image.desktopProps}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              className={`
                object-cover
                transition-opacity duration-1000
                ${index === current ? "opacity-80" : "opacity-0"}
              `}
            />
          </picture>
        ))}
      </div>

      {/* テキストコンテンツ */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-white">
        <div className="text-center space-y-8 max-w-4xl">
          <div className="flex justify-center flex-wrap py-4 gap-4">
            <h1
              aria-label="和太鼓 早春の陣"
              className="text-[6vh] tracking-wider writing-mode-vertical"
            >
              {chars.map((char, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className={`
                    inline-block mx-[0.1em]
                    transition-opacity duration-700
                    ${index < visibleCount ? "opacity-100" : "opacity-0"}
                  `}
                >
                  {char}
                </span>
              ))}
            </h1>
          </div>
        </div>
      </div>

      {/* スクロールダウンボタン */}
      <a
        href="#about"
        className="
          absolute bottom-8 left-1/2 -translate-x-1/2
          z-30
          w-10 h-10
          rounded-full
          bg-white/30 backdrop-blur-sm
          flex items-center justify-center
          text-white
          hover:bg-white/40
          transition-colors
          animate-bounce
          motion-reduce:animate-none
        "
        aria-label="スクロールダウン"
      >
        <ChevronDown className="w-7 h-7" />
      </a>
    </div>
  );
}