import BrowserOnly from '@docusaurus/BrowserOnly';

// Wraps the entire app. This is the officially supported way to add global,
// route-independent UI in Docusaurus without ejecting/swizzling core theme
// components. Kept intentionally tiny.
export default function Root({ children }) {
  return (
    <>
      <BrowserOnly>
        {() => {
          const ScrollProgress = require('@site/src/components/ScrollProgress').default;
          const BackToTop = require('@site/src/components/BackToTop').default;
          const ImageZoom = require('@site/src/components/ImageZoom').default;
          return (
            <>
              <ScrollProgress />
              <BackToTop />
              <ImageZoom />
            </>
          );
        }}
      </BrowserOnly>
      {children}
    </>
  );
}
