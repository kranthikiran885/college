import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "CTMS 2.0 - College Transport Management System",
  description: "Smart, AI-powered college transport platform with real-time tracking",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white`}>
        {children}
      </body>
    </html>
  )
}
