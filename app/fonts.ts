// app/fonts.ts
import { Hina_Mincho } from 'next/font/google';

export const hinaMincho = Hina_Mincho({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hina-mincho",
  display: "swap",
});
