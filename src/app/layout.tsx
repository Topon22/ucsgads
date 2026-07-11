import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Universal Consulting Services Group | Study in USA from Bangladesh",
  description:
    "Helping Bangladeshi students secure admission to affordable U.S. universities with expert guidance, scholarship support, CPT/OPT opportunities, and visa assistance. Book your FREE consultation today.",
  keywords: [
    "study in USA from Bangladesh",
    "US university admission Bangladesh",
    "affordable US universities",
    "scholarship for Bangladeshi students",
    "F1 visa assistance Bangladesh",
    "CPT OPT opportunities",
    "education consultant Bangladesh",
    "US college admission",
    "study abroad consultant",
    "American university admission",
  ],
  authors: [{ name: "Universal Consulting Services Group" }],
  icons: {
    icon: "https://static.wixstatic.com/media/9fb414_7613decdaa34457a8339812d3eb79d65%7Emv2.jpg/v1/fill/w_32%2Ch_32%2Clg_1%2Cusm_0.66_1.00_0.01/9fb414_7613decdaa34457a8339812d3eb79d65%7Emv2.jpg",
  },
  openGraph: {
    title: "Your American Dream Starts With One Smart Decision | UCSG",
    description:
      "Helping Bangladeshi students secure admission to affordable U.S. universities with expert guidance, scholarship support, and visa assistance.",
    url: "https://www.universalconsultingservices.com",
    siteName: "Universal Consulting Services Group",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study in USA from Bangladesh | Universal Consulting Services",
    description:
      "Affordable US universities, scholarship guidance, and visa support for Bangladeshi students. Book a FREE consultation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Universal Consulting Services Group",
              url: "https://www.universalconsultingservices.com",
              logo: "https://static.wixstatic.com/media/9fb414_7613decdaa34457a8339812d3eb79d65%7Emv2.jpg",
              description:
                "Trusted education consulting company helping Bangladeshi students study in the United States.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Delaware",
                addressCountry: "US",
              },
              telephone: "+1(302) 893-5594",
              email: "info@universalconsultingservices.com",
              sameAs: [
                "https://www.facebook.com/universalconsultingservices",
              ],
              areaServed: {
                "@type": "Country",
                name: "Bangladesh",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "How much does it cost to study in the USA from Bangladesh?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Tuition costs vary widely from $8,000 to $40,000 per year depending on the university and program. UCSG specializes in connecting students with affordable universities offering quality education starting from $8,000/year.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I work while studying in the USA?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes! Through CPT (Curricular Practical Training) you can work during your studies, and through OPT (Optional Practical Training) you can work for up to 12 months after graduation (36 months for STEM fields).",
                  },
                },
                {
                  "@type": "Question",
                  name: "What is the visa success rate with UCSG?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "UCSG maintains a very high visa success rate through thorough documentation preparation, mock interviews, and personalized guidance throughout the visa application process.",
                  },
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.universalconsultingservices.com",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Study in USA",
                  item: "https://www.universalconsultingservices.com/#services",
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}