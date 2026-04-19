import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: { default: "BrainTrain LLP", template: "%s | BrainTrain LLP" },
  description: "India's AI Innovation Holding Company — Training, Consulting, Incubation & Research.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#0f1117] text-[#e8eaf0] font-body antialiased">
        {children}
      </body>
    </html>
  );
}
