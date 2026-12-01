const performers = [
  {
    name: "悠久太鼓愛好会 鶴亀会",
    description: [
      "長岡技術科学大学の",
      "和太鼓サークルです。",
      "長岡市内を中心に",
      "各種イベントや",
      "老人ホーム等の施設に",
      "訪問して演奏しています。",
      "また大花火大会で有名な",
      '"長岡まつり"をはじめ、',
      "夏のお祭りシーズンに",
      "おいては連日フル活動!!",
      "長岡市の至る所で我々の姿が",
      "見られるハズです!",
    ],
  },
  {
    name: "輪太鼓衆 転太鼓舞",
    description: [
      "長岡造形大学の",
      "和太鼓サークルです。",
      "私たちは",
      "「輪になって楽しく",
      "太鼓を叩こう!」を",
      "コンセプトに、",
      "日々太鼓練習に",
      "打ち込んでいます。",
      "長岡市を中心として、",
      "県内各地のイベントや",
      "お祭りに参加し、",
      "元気よく活動中です。",
      "かけ声はいつも...",
      "「ちょいさー!」",
    ],
  },
];

type PerformerInfo = {
  name: string;
  description: string[];
};

function PerformerCard({ name, description }: PerformerInfo) {
  return (
    <div className="pt-2 min-w-0">
      <h3 className="text-center text-2xl tracking-[0.12em] mb-4">
        {name}
      </h3>

      <p className="text-center text-sm md:text-base leading-[2] tracking-[0.06em]">
        {description.map((phrase, index) => (
          <span key={index} className="inline-block">
            {phrase}
          </span>
        ))}
      </p>
    </div>
  );
}

export function Performer() {
  return (
    <section id="performer" className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20">

        {/* セクションタイトル */}
        <h2 className="text-center text-4xl md:text-5xl tracking-[0.12em] text-[#9b4650] mb-20">
          出演団体
        </h2>

        <div className="px-4 md:px-8">
          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-16 items-stretch">

            {/* つるかめ紹介 */}
            <PerformerCard {...performers[0]} />

            {/* 区切り線 */}
            <div
              aria-hidden="true"
              className="hidden md:block w-px bg-stone-500/70 self-stretch"
            />

            {/* てんてこ紹介 */}
            <PerformerCard {...performers[1]} />

          </div>
        </div>
      </div>
    </section>
  );
}