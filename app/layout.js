import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "CloudNova Solutions | Cloud, Web & DevOps Services",
  description:
    "CloudNova Solutions provides cloud infrastructure, web development and DevOps automation services to help businesses build and scale digital solutions.",
  keywords: [
    "Cloud Solutions",
    "Web Development",
    "DevOps Services",
    "Cloud Infrastructure",
    "CloudNova Solutions",
  ],
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
