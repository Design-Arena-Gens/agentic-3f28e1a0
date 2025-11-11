import type { Metadata } from "next";
import { Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const tiroDevanagari = Tiro_Devanagari_Hindi({
  weight: ['400'],
  subsets: ['devanagari'],
  variable: '--font-hindi',
});

export const metadata: Metadata = {
  title: "भानगढ़ की कहानी - The Legend of Bhangarh",
  description: "राजकुमारी रत्नावली और तांत्रिक सिंधु की रहस्यमयी कहानी",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className={`${tiroDevanagari.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
