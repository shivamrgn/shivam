import dynamic from "next/dynamic";
import { identity } from "@/data/portfolio";

// JSON-LD Person structured data
function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: identity.name,
    jobTitle: identity.title,
    email: identity.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vadodara",
      addressCountry: "IN",
    },
    knowsAbout: [
      "C++",
      "Python",
      "TypeScript",
      "Storage engines",
      "LSM-tree",
      "Write-ahead log",
      "POSIX I/O",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "Computer networks",
      "Operating systems",
    ],
    ...(identity.github ? { sameAs: [identity.github] } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// Lazy-load the client shell
const PageShell = dynamic(() => import("@/components/PageShell"), {
  ssr: true,
});

export default function Page() {
  return (
    <>
      <PersonJsonLd />
      <PageShell />
    </>
  );
}
