import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { ThemeProvider } from "next-themes";
import { spaceGrotesk, ibmPlexMono, sourceSerif4 } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Groundstate Protocol — The trust layer for environmental RWAs",
  description:
    "Infrastructure to convert real-world conservation, carbon and biodiversity into verifiable on-chain assets trusted by institutional buyers.",
  openGraph: {
    title: "Groundstate Protocol",
    description: "The trust layer for environmental RWAs",
    type: "website",
  },
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${sourceSerif4.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
