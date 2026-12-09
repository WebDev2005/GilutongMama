import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GilutongMama | Lutong Bahay, Lasang Pamilya",
    template: "%s | GilutongMama",
  },
  description:
    "Enjoy delicious Filipino home-cooked meals, lovingly prepared and served fresh for you. A little taste of home from GilutongMama.",
  keywords: ["Filipino food", "home-cooked meals", "lutong bahay", "GilutongMama"],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "GilutongMama | Lutong Bahay, Lasang Pamilya",
    description: "Delicious Filipino home-cooked meals, lovingly prepared and served fresh.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
