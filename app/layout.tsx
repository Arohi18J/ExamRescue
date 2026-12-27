import type { Metadata, Viewport } from "next";
import "@fontsource-variable/baloo-2/index.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource/kalam/400.css";
import "@fontsource/kalam/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExamRescue: Class 10 board exams, taught by hand",
  description: "An AI teacher who writes and talks you through CBSE and Maharashtra SSC Class 10, and a plan that follows the marks.",
};
export const viewport: Viewport = { themeColor: "#ffd02e" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
