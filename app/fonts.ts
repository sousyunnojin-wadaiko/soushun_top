import localFont from "next/font/local";

export const hinaMincho = localFont({
  src: "./fonts/HinaMincho-subset.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-hina-mincho",
  display: "swap",
  preload: true,
});