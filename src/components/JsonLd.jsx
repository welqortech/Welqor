// Structured data (schema.org) about the page it sits in. Only describe what
// is on the page, and only what is true: no ratings, no invented reviews.
// "<" is escaped so that "</script>" in a text cannot close the tag.
export default function JsonLd({ data }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
    /</g,
    String.fromCharCode(92) + 'u003c'
  );
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
