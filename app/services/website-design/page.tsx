import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Website Design in Nigeria | Kaytech Web Solutions",
  description: "Kaytech Web Solutions designs modern, responsive websites for Nigerian businesses, with clear layouts, thoughtful user journeys and brand-led visuals.",
  path: "/services/website-design",
});

export default function WebsiteDesignPage() {
  return (
    <ServiceLandingPage
      eyebrow="WEBSITE DESIGN IN NIGERIA"
      heading="Professional website design for businesses in Nigeria."
      intro="Kaytech Web Solutions creates modern, responsive website designs that help Nigerian businesses present their services clearly, build credibility and encourage enquiries."
      description="Our website design service is shaped around your business goals, audience, content and brand. We plan the page structure, visual direction and user journeys before preparing the design for handover."
      benefits={[
        "Custom website layouts aligned with your business and brand",
        "Responsive designs for desktop, tablet and mobile screens",
        "Clear page structure and intuitive user journeys",
        "Consistent typography, colour and visual hierarchy",
        "Reusable design patterns for a consistent experience",
        "Design presentation, refinement and final handover",
      ]}
      bestFor={[
        "Small businesses building their first professional website",
        "Established companies refreshing an outdated website",
        "Startups that need a credible digital presence",
        "Organisations that want a clear, purposeful website experience",
      ]}
      related={[
        { href: "/services/business-websites", label: "Business Website Design" },
        { href: "/services/ecommerce", label: "E-commerce Website Design" },
        { href: "/services/custom-website-design", label: "Custom Website Design" },
      ]}
    />
  );
}
