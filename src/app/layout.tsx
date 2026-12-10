import type { Metadata, Viewport } from "next";
import { Anton, JetBrains_Mono, Roboto } from "next/font/google";
import "./globals.css";

const display = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const body = Roboto({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Boubakeur Adda — Web Application Penetration Tester",
  description:
    "Cybersecurity specialist with 8+ years of experience in web application penetration testing, vulnerability assessment, and security auditing. 82+ vulnerabilities responsibly disclosed across international platforms. Creator of the minimoch digital currency and its full-stack platform.",
  keywords: [
    "penetration tester",
    "cybersecurity",
    "web application security",
    "OWASP",
    "ethical hacking",
    "bug bounty",
    "Boubakeur Adda",
    "minimoch",
    "full-stack",
  ],
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="bg-ink text-bone">
        {children}
        <div className="scanlines" aria-hidden="true" />
        <div className="scanbar" aria-hidden="true" />
      </body>
    </html>
  );
}
