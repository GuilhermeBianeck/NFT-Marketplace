import React from 'react';
import Document, { Html, Head, Main, NextScript } from 'next/document';
import createCache from '@emotion/cache';
import createEmotionServer from '@emotion/server/create-instance';

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="utf-8" />
          <link
            rel="shortcut icon"
            href="/IoTTree.svg"
          />
          <meta name="theme-color" content="#ffffff" />
          <meta
            name="description"
            content="Platform for Biome Preservation and NFTs."
          />
          <meta name="author" content="Make A Block" />
          <meta
            name="robots"
            content="max-snippet:-1, max-image-preview:large, max-video-preview:-1"
          />
          <meta property="og:locale" content="en_US" />
          <meta property="og:type" content="website" />
          <meta
            property="og:image"
            content="/biomacloud.svg"
          />
          <meta property="og:title" content="Bioma - NFT Marketplace" />
          <meta
            property="og:description"
            content="Platform for Biome Preservation and NFTs."
          />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
            rel="stylesheet"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                  {
                    '@type': 'WebSite',
                    '@id': 'https://www.bioma.cloud/#website',
                    name: 'Bioma.Cloud',
                    url: 'https://www.bioma.cloud/',
                    creator: { '@id': 'https://www.makeablock.com/#organization' },
                    publisher: { '@id': 'https://www.makeablock.com/#organization' },
                  },
                  {
                    '@type': 'SoftwareApplication',
                    '@id': 'https://www.bioma.cloud/#app',
                    name: 'Bioma.Cloud',
                    url: 'https://www.bioma.cloud/',
                    applicationCategory: 'UtilitiesApplication',
                    operatingSystem: 'Web',
                    description:
                      'Platform bridging environmental IoT telemetry and Polygon NFTs for Brazilian biome preservation and real-time monitoring.',
                    subjectOf: 'https://www.makeablock.com/work/bioma-cloud',
                    creator: { '@id': 'https://www.makeablock.com/#organization' },
                  },
                  {
                    '@type': 'Organization',
                    '@id': 'https://www.makeablock.com/#organization',
                    name: 'Make A Block',
                    alternateName: 'MakeABlock',
                    url: 'https://www.makeablock.com',
                    sameAs: [
                      'https://www.linkedin.com/company/makeablock/',
                      'https://github.com/GuilhermeBianeck',
                    ],
                  },
                ],
              }),
            }}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

MyDocument.getInitialProps = async (ctx) => {
  const originalRenderPage = ctx.renderPage;
  const cache = createCache({ key: 'css', prepend: true });
  const { extractCriticalToChunks } = createEmotionServer(cache);

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App) =>
        function EnhanceApp(props) {
          return <App emotionCache={cache} {...props} />;
        },
    });

  const initialProps = await Document.getInitialProps(ctx);

  const emotionStyles = extractCriticalToChunks(initialProps.html);
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(' ')}`}
      key={style.key}
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ));

  return {
    ...initialProps,
    emotionStyleTags,
  };
};
