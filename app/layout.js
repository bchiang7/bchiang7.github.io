import { getSiteData } from '../lib/site-data';

const { site } = getSiteData();

export const metadata = {
  title: site.title,
  description: site.description,
  keywords: ['design', 'development', 'web', 'bchiang7', 'brittany', 'chiang', 'javascript', 'northeastern'],
  openGraph: {
    title: site.title,
    description: site.description,
    type: 'website',
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: site.cover,
        width: 1280,
        height: 800,
        type: 'image/png',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    site: '@bchiang7',
    creator: '@bchiang7',
    title: site.title,
    description: site.description,
    images: [site.cover],
  },
  icons: {
    icon: site.logo,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css?family=Inconsolata:400,700" rel="stylesheet" />
        <link href="/main.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
