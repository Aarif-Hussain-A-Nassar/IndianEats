import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const fraunces = localFont({variable:'--font-playfair',display:'swap',src:[{path:'../../public/fonts/font-1.ttf',weight:'300',style:'normal'},{path:'../../public/fonts/font-2.ttf',weight:'400',style:'normal'},{path:'../../public/fonts/font-3.ttf',weight:'600',style:'normal'},{path:'../../public/fonts/font-4.ttf',weight:'700',style:'normal'},{path:'../../public/fonts/font-5.ttf',weight:'800',style:'normal'}]});

const plusJakartaSans = localFont({variable:'--font-lato',display:'swap',src:[{path:'../../public/fonts/font-6.ttf',weight:'300',style:'normal'},{path:'../../public/fonts/font-7.ttf',weight:'400',style:'normal'},{path:'../../public/fonts/font-8.ttf',weight:'500',style:'normal'},{path:'../../public/fonts/font-9.ttf',weight:'600',style:'normal'},{path:'../../public/fonts/font-10.ttf',weight:'700',style:'normal'},{path:'../../public/fonts/font-11.ttf',weight:'800',style:'normal'}]});

export const metadata: Metadata = {
  title: "Indian Eats – Authentic Indian Recipes & Spices",
  description:
    "Explore the rich world of Indian cuisine — discover authentic recipes, hand-picked spices, and culinary traditions from across India.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
