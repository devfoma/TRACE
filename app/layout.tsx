import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "@/lib/session";
import { ProjectsProvider } from "@/lib/projects-context";

export const metadata: Metadata = {
  title: "TRACE | Transparent Road Accountability & Construction Ecosystem",
  description: "A digital ecosystem that enhances transparency, efficiency, and public participation in tracking government projects in Nigeria.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">
        <SessionProvider>
          <ProjectsProvider>
            {children}
          </ProjectsProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
