interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Renders trusted, statically-authored JSON-LD. Never pass user input here. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}