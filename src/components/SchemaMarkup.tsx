interface SchemaMarkupProps {
  title: string;
  description: string;
  calculatorType?: string;
  featureList?: string[];
  ratingValue?: number;
  ratingCount?: number;
}

/**
 * Schema Markup Component for SEO
 * Generates structured data for calculator pages
 */
export default function SchemaMarkup({
  title,
  description,
  calculatorType = 'Calculator',
  featureList = [],
  ratingValue = 4.8,
  ratingCount = 1000,
}: SchemaMarkupProps) {
  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": title,
    "description": description,
    "applicationCategory": `${calculatorType}Application`,
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": featureList.length > 0 ? featureList : [`${title} calculations`, "Real-time results", "Mobile-friendly"],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": ratingValue,
      "ratingCount": ratingCount,
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://calhub.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Calculators",
        "item": "https://calhub.com/calculator"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": title,
        "item": `https://calhub.com/calculator/${title.toLowerCase().replace(/\s+/g, '-')}`
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What is ${title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `${title} is a free online calculator tool that helps you ${description.toLowerCase()}. It provides instant, accurate results.`
        }
      },
      {
        "@type": "Question",
        "name": `How to use the ${title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Simply enter your values in the input fields above and the calculator will automatically compute the results in real-time. All calculations are performed instantly in your browser.`
        }
      },
      {
        "@type": "Question",
        "name": `Is the ${title} free to use?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes, ${title} is completely free to use with no registration required. You can use it as many times as you need.`
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}