import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;600;800&display=swap" rel="stylesheet" />
        <meta name="description" content="RFC Industries - Manufacturer, Exporter & Supplier of Industrial Chemicals" />
      </Head>
      <body className="antialiased font-inter text-slate-800 bg-industrial-light">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
