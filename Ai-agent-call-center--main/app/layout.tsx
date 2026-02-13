import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { AuthProvider } from "@/components/providers/auth-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { PropertyProvider } from "@/components/providers/property-provider";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HOWSEE - 3D Virtual Tour SaaS for Real Estate",
  description: "Transform real estate with immersive 3D virtual tours. Create, share, and showcase properties like never before.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <ScrollProgress />
            <AuthProvider>
              <PropertyProvider>
                <LanguageProvider>
                  <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors">
                    <Header />
                    <main className="flex-1 bg-background">{children}</main>
                    <Footer />
                  </div>
                </LanguageProvider>
              </PropertyProvider>
            </AuthProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
