import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Custom Website Design in Nigeria | Kaytech Web Solutions",
  description: "Custom website design for Nigerian businesses with specific brand, content and user-experience needs. Plan a tailored website with Kaytech.",
  path: "/services/custom-website-design",
});

export default function CustomWebsiteDesignPage() {
  return (
    <ServiceLandingPage
      eyebrow="CUSTOM WEBSITE DESIGN"
      heading="Custom website design shaped around your business."
      intro="When a standard layout does not fit, Kaytech Web Solutions designs a tailored website experience around your brand, audience, content and business requirements."
      description="Custom website design is planned around the page structures, content priorities and user journeys your project needs, rather than forcing your business into a one-size-fits-all layout."
      benefits={[
        "Page layouts shaped around your specific requirements",
        "Business-focused user journeys and content structure",
        "Tailored visual direction aligned with your brand",
        "Custom page designs for more detailed content",
        "Responsive interface designs across devices",
        "Design refinement and organised handover",
      ]}
      bestFor={[
        "Businesses with requirements beyond a standard website layout",
        "Established teams seeking a more distinctive online presence",
        "Projects that need tailored page structures and user journeys",
        "Brands that want a website design aligned with their identity",
      ]}
      related={[
        { href: "/services/website-design", label: "Website Design" },
        { href: "/services/ecommerce", label: "E-commerce Website Design" },
        { href: "/quote", label: "Discuss Your Website Design" },
      ]}
    />
  );
}
