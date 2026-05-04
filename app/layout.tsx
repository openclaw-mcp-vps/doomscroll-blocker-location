import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DoomScroll Blocker — Location-Based App Blocking",
  description: "Block social media apps until you physically move outside. GPS-verified productivity for remote workers and students."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bce793ea-ef74-4e2e-8663-12d6e1ce5a1b"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
