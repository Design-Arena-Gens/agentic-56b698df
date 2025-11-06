import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadGen Agent",
  description: "Autonomous lead generation AI agent for any business."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="bg-slate-950 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_55%)] min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
