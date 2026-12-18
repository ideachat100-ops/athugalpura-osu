import type { Metadata } from "next";
import { getAssetPath } from "@/lib/basePath";
import { LanguageProvider } from "@/context/LanguageContext";
import InitialLoader from "@/components/InitialLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: "ඇතුගල්පුර ඔසු | Athugalpura Osu – Hela Wedakama & Manthra Shasthraya",
  description:
    "Athugalpura Osu preserves traditional Sri Lankan medicine, herbal heritage and mantra knowledge with the dignity of the Kandyan era. හෙළ වෙදකමේ අභිමානය, පරම්පරාවෙන් පරම්පරාවට.",
  icons: {
    icon: getAssetPath("/images/figma/logo_elephant.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="si" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("athugalpura_intro_seen")==="1"){document.documentElement.dataset.loader="done"}}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;500;600;700;800&family=Cinzel:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400..800;1,400..800&family=Yaldevi:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#211D19] text-[#F5EBD8] antialiased selection:bg-[#C6A15B]/30 selection:text-[#F5EBD8]">
        <LanguageProvider>
          <InitialLoader />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
