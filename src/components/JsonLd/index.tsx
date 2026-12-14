import type { StructuredData } from '@/lib/structured-data';

type JsonLdProps = {
  data: StructuredData | StructuredData[];
};

// Writes what a page says about itself to a search engine into the page.
// The objects are made in src/lib/structured-data.ts.
export function JsonLd({ data }: JsonLdProps) {
  return (
    <>
      {(Array.isArray(data) ? data : [data]).map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          // A "<" in a text must not end the script early.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  );
}
