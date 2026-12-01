import type { Metadata } from "next"
import "./globals.css"
import "./academic.css"

export const metadata: Metadata = {
  title: "Zhenyu Chen | Computational Modeling & Trustworthy AI",
  description: "Zhenyu Chen's research in indoor environmental modeling, AI-assisted built environments, adversarial robustness, and language-model evaluation.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
