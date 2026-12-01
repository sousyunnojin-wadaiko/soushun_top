const menuItems = [
  { label: "公演について", href: "#about" },
  { label: "出演団体", href: "#performer" },
  { label: "歴史", href: "#history" },
  { label: "SNS 情報", href: "#sns" },
];

export function Footer() {
  return (
    <footer className="bg-[#190F07] text-white py-10 px-6">
      <div
        className="
          max-w-6xl mx-auto
          grid
          md:grid-cols-[1fr_1.5fr]
          lg:grid-cols-[1fr_220px_320px]
          pb-10 gap-10
          text-sm md:text-base
        "
      >
        {/* 左：公演名 */}
        <div className="md:col-span-2 lg:col-span-1">
          <p className="text-xl md:text-2xl tracking-[0.18em]">
            和太鼓　早春の陣
          </p>
        </div>

        {/* 中央：ページ内リンク */}
        <nav aria-label="フッターナビゲーション">
          <p className="mb-3 tracking-[0.12em] text-lg md:text-xl">
            リンク
          </p>

          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="hover:opacity-70"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 右：お問い合わせ */}
        <div className="min-w-0">
          <p className="mb-3 tracking-[0.12em] text-lg md:text-xl">
            お問い合わせ
          </p>

          <address className="space-y-2 not-italic">
            <p>和太鼓「早春の陣」実行委員会</p>

            <a
              href="mailto:sousyunnojin.wadaiko@gmail.com"
              className="block hover:opacity-70 break-all"
            >
              sousyunnojin.wadaiko@gmail.com
            </a>

            <a
              href="https://www.instagram.com/sousyunnojin"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:opacity-70"
            >
              Instagram: @sousyunnojin
            </a>

            <a
              href="https://x.com/sousyunnojin"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:opacity-70"
            >
              X: @sousyunnojin
            </a>
          </address>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-stone-600 pt-5 text-center mt-5">
        <p>
          © 2026 和太鼓「早春の陣」実行委員会. All rights reserved.
        </p>
      </div>
    </footer>
  );
}