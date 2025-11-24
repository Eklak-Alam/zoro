import NavbarSection from "@/components/NavbarSection";
import "./globals.css";
import FooterSection from "@/components/FooterSection";
import LenisSmoothScroll from "@/components/LenisSmoothScroll";

export const metadata = {
  title: "Gaprio",
  description: "Gaprio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LenisSmoothScroll>
          <main className="bg-white">
            <NavbarSection />
            {children}
            <FooterSection />
          </main>
        </LenisSmoothScroll>
      </body>
    </html>
  );
}