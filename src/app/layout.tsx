import type { Metadata } from "next"
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google"
import "./globals.css"
import CursorTrail from "@/components/ui/CursorTrail"
import ScrollToHash from "@/components/ui/ScrollToHash"
import InteractiveBackground from "@/components/ui/InteractiveBackground"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
})

export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
  title: "Manasa Kallam — CS Engineer & AI Builder",
  description:
    "Portfolio of Manasa Kallam — Graduate CS student at UF specializing in backend systems, agentic AI, and graph intelligence.",
  keywords: ["Manasa Kallam", "Software Engineer", "AI", "LangGraph", "Neo4j", "University of Florida"],
  openGraph: {
    title: "Manasa Kallam",
    description: "CS Engineer | Agentic AI | Backend Systems",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-bg text-text font-body">
        <InteractiveBackground />
        <CursorTrail />
        <ScrollToHash />
        {children}
      </body>
    </html>
  )
}
