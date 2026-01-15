import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Gusti Pratama Adni | Portfolio",
  description: "Web Portfolio PKL",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  );
}
