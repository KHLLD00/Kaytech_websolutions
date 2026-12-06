import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Business Website Design in Nigeria | Kaytech Web Solutions",
  description: "Business website design for Nigerian startups, small businesses and established companies. Create a credible online presence with Kaytech Web Solutions.",
  path: "/services/business-websites",
});

export default function BusinessWebsitesPage() {
  return (
    <ServiceLandingPage
      eyebrow="BUSINESS WEBSITE DESIGN"
      heading="Business website design that gives your company a stronger online presence."
      intro="Kaytech Web Solutions designs professional business websites that explain what your company offers, build trust with potential customers and make it easier for people to enquire."
      description="We design the essential pages and user journeys your business needs to present its services, communicate its value and guide visitors towards contacting you."
      benefits={[
        "Professional Home, About, Services and Contact page designs",
        "Clear presentation of your products, services and value proposition",
        "Responsive layouts for mobile, tablet and desktop",
        "Contact and lead-capture form designs where required",
        "Space for business details, testimonials and social links",
        "Consistent page layouts and clear visual hierarchy",
      ]}
      bestFor={[
        "Small and growing Nigerian businesses",
        "Established companies and professional service firms",
        "Startups preparing to launch their online presence",
        "Organisations that need a more credible company website",
      ]}
      related={[
        { href: "/services/website-design", label: "Website Design" },
        { href: "/pricing", label: "Website Design Packages" },
        { href: "/quote", label: "Request a Website Design Quote" },
      ]}
    />
  );
}
