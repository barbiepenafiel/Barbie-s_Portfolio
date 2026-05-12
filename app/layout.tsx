import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Barbie Peñafiel | IT Student & Creative Developer",
  description:
    "Modern portfolio for an IT student blending web development, UI/UX, and graphic design.",
  keywords: [
    "IT student",
    "web developer",
    "graphic designer",
    "UI/UX",
    "portfolio",
    "Next.js",
  ],
  authors: [{ name: "Barbie Penafiel" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full scroll-smooth`}>
      <body className="min-h-full overflow-x-hidden bg-[#fffef7] font-sans text-slate-900 antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
