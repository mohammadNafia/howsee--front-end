import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { AuthProvider } from "@/components/providers/auth-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ChatbotProvider } from "@/components/providers/chatbot-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import ChatbotAssistant from "@/components/chatbot-assistant";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Flow - AI Agents for Business",
  description: "AI Agents that understand, engage, and scale your business.",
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
              <LanguageProvider>
                <ChatbotProvider>
                  <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors">
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Footer />
                    <ChatbotAssistant />
                  </div>
                </ChatbotProvider>
              </LanguageProvider>
            </AuthProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
