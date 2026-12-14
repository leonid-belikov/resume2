import type { Metadata } from "next";
import { Courier_Prime, Inter, Newsreader } from "next/font/google";
import FooterResumeAction from "./_components/FooterResumeAction";
import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
import "./globals.css";

// Variable names are referenced by the font tokens in globals.css.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier-prime",
});

export const metadata: Metadata = {
  title: "Leonid Belikov",
  description: "Frontend developer portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${courierPrime.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <div className="mx-auto flex w-full max-w-content flex-1 flex-col px-[clamp(20px,5vw,64px)]">
          <SiteHeader />
          {children}
        </div>
        <SiteFooter action={<FooterResumeAction />} />
      </body>
    </html>
  );
}
