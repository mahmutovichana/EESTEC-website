import { Google_Sans_Flex, Inter, JetBrains_Mono } from "next/font/google";

const primary = Google_Sans_Flex({
  variable: "--font-primary",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  preload: true,
});

const secondary = Inter({
  subsets: ["latin"],
  variable: "--font-secondary",
  display: "swap",
});

const tertiary = Inter({
  subsets: ["latin"],
  variable: "--font-tertiary",
  display: "swap",
});

const code = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
});

export const fonts = {
  primary,
  secondary,
  tertiary,
  code
};
