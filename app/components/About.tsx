import Image from "next/image";

import turukameUsagi from "@/public/image/turukameUsagi.webp";
import taikoOnly from "@/public/image/taikoOnly.webp";

const eventPages = [
  {
    label: "次回（第26回）のページへ",
    href: "https://26th-soushun-web.vercel.app/",
  },
  {
    label: "前回（第25回）のページへ",
    href: "https://25th-soushun.vercel.app/",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* 黄色帯 */}
      <div
        aria-hidden="true"
        className="
          absolute
          top-0
          left-1/2
          z-0
          h-[360px]
          w-[160vw]
          -translate-x-1/2
          rounded-b-[50%]
          bg-[#E8C15A]
          pointer-events-none
        "
      />

      {/* 早春の陣の紹介 */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 pt-10">
        <div className="grid md:grid-cols-2 items-start">
          <div className="text-base md:text-lg leading-relaxed pt-8">
            <p className="leading-[3] tracking-[0.1em]">
              <span className="block">
                和太鼓「早春の陣」は、<br />
                毎年春に開催される和太鼓演奏会です。
              </span>

              <span className="block">
                <span className="inline-block">
                  <ruby>
                    悠久太鼓<rt>ゆうきゅうだいこ</rt>
                    愛好会<rt>あいこうかい</rt>
                    鶴亀会<rt>つるかめかい</rt>
                  </ruby>
                </span>
                と
                <span className="inline-block">
                  <ruby>
                    輪太鼓衆<rt>わだいこしゅう</rt>
                    転太鼓舞<rt>てんてこまい</rt>
                  </ruby>
                </span>
                が
                <span className="inline-block">
                  中心となって開催しています。
                </span>
              </span>
            </p>
          </div>

          {/* 鶴亀・うさぎのイラスト */}
          <div className="relative flex justify-center">
            <Image
              src={turukameUsagi}
              alt=""
              aria-hidden="true"
              loading="lazy"
              sizes="(min-width: 768px) 500px, 250px"
              className="
                w-[250px]
                md:w-[500px]
                h-auto
                translate-x-12
                md:translate-x-20
                translate-y-5
                md:-translate-y-4
                pointer-events-none
                select-none
              "
            />
          </div>
        </div>
      </div>

      {/* セクションタイトル */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10">
        <h2 className="text-center text-4xl md:text-5xl tracking-[0.12em] text-[#9b4650] mb-20">
          公演について
        </h2>
      </div>

      {/* 公演情報 */}
      <div className="relative mb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="lg:w-[45%] flex justify-center">
            <div className="w-[90%] max-w-xl">

              <dl>
                {/* 開催日時 */}
                <div className="flex border-b border-stone-400 py-4">
                  <dt className="w-35 shrink-0">
                    <p className="text-2xl">開催日時</p>
                    <p className="text-base">（目安）</p>
                  </dt>

                  <dd className="flex-1 text-xl">
                    2月下旬〜3月初旬<br />
                    昼頃に開演
                  </dd>
                </div>

                {/* 会場 */}
                <div className="flex py-4">
                  <dt className="w-35 shrink-0">
                    <p className="text-2xl">会場</p>
                  </dt>

                  <dd className="flex-1 text-xl">
                    アオーレ長岡<br />
                    市民交流ホールA<br />
                    〒940-0062<br />
                    新潟県長岡市大手通<br />
                    １丁目４番地１０
                  </dd>
                </div>
              </dl>

              {/* 特設ページ */}
              <div className="mt-3 pt-6">
                <p className="text-[#9b4650] text-xl md:text-2xl mb-4 text-center tracking-[0.12em]">
                  特設ページ
                </p>

                <div className="flex flex-col gap-5">
                  {eventPages.map((event) => (
                    <a
                      key={event.href}
                      href={event.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        block
                        bg-[#12183a]
                        hover:bg-[#9b4650]
                        text-white
                        py-2
                        rounded-full
                        transition-colors
                        duration-300
                        text-center
                        text-base
                        tracking-wider
                        shadow-md
                        shadow-black/50
                      "
                    >
                      {event.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 太鼓のイラスト */}
          <Image
            src={taikoOnly}
            alt=""
            aria-hidden="true"
            loading="lazy"
            sizes="(min-width: 1400px) 700px, 50vw"
            className="
              hidden
              lg:block
              w-[50vw]
              max-w-[700px]
              h-auto
              absolute
              right-0
              top-0
              pointer-events-none
              select-none
            "
          />
        </div>
      </div>
    </section>
  );
}