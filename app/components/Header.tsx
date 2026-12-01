"use client";

import { useEffect, useState } from "react";
import styles from "./Header.module.css";

// ナビゲーション項目（Astro版と統一）
const menuItems = [
    { label: '公演について', href: '#about' },
    { label: '出演団体', href: '#performer' },
    { label: '歴史', href: '#history' },
    { label: 'SNS情報', href: '#sns' },
];

const DESKTOP_MEDIA_QUERY = "(min-width: 1110px)";
const SCROLL_THRESHOLD = 20;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // スクロール位置によるヘッダー背景の変更
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // PC表示に切り替わったらモバイルメニューを閉じる
  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <header
      id="header"
      className={`${styles.header} ${
        isScrolled || isMobileMenuOpen ? styles.solid : ""
      }`}
    >
      <div className={styles.inner}>
        {/* ロゴ */}
        <div className={styles.logo}>
          <a
            href="#top"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            和太鼓 早春の陣
          </a>
        </div>

        {/* PC用ナビゲーション */}
        <nav
          aria-label="メインナビゲーション"
          className={styles.desktopNav}
        >
          {menuItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        {/* ハンバーガーボタン */}
        <button
          type="button"
          className={`${styles.menuButton} ${
            isMobileMenuOpen ? styles.open : ""
          }`}
          onClick={() => {
            setIsMobileMenuOpen((prev) => !prev);
          }}
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen}
          aria-label={
            isMobileMenuOpen
              ? "メニューを閉じる"
              : "メニューを開く"
          }
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* モバイル用ナビゲーション */}
      <nav
        id="mobile-menu"
        aria-label="モバイルナビゲーション"
        aria-hidden={!isMobileMenuOpen}
        className={`${styles.mobileMenu} ${
          isMobileMenuOpen ? styles.visible : ""
        }`}
      >
        {menuItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={isMobileMenuOpen ? 0 : -1}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}