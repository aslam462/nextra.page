import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Your e-commerce app description" />
        <title>My E-Commerce App</title>
      </Head>
      <body>
        <Main />       {/* This renders your pages */}
        <NextScript /> {/* This loads Next.js scripts */}
      </body>
    </Html>
  );
}
