import ServiceLandingPage from "@/components/services/ServiceLandingPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "E-commerce Website Design in Nigeria | Kaytech",
  description: "E-commerce website design for Nigerian retailers and brands. Kaytech plans clear product pages, category layouts and shopping journeys.",
  path: "/services/ecommerce",
});

export default function EcommercePage() {
  return (
    <ServiceLandingPage
      eyebrow="E-COMMERCE WEBSITE DESIGN"
      heading="E-commerce website design for Nigerian retailers and brands."
      intro="Kaytech Web Solutions designs online-store experiences that present products clearly and help customers move confidently from browsing towards checkout."
      description="Our e-commerce design work focuses on the store structure and shopping experience, including product discovery, product information, cart layouts and checkout interface design."
      benefits={[
        "Product listing and product detail page designs",
        "Clear product categories and navigation structure",
        "Responsive shopping experiences across devices",
        "Cart and checkout interface design",
        "Consistent product page layouts",
        "Clear visual hierarchy for product information and calls to action",
      ]}
      bestFor={[
        "Retail businesses planning to take their products online",
        "Existing stores looking to improve their online shopping experience",
        "Businesses preparing the design for a new online store",
        "Brands that need clearer product browsing and presentation",
      ]}
      related={[
        { href: "/services/website-design", label: "Website Design" },
        { href: "/services/custom-website-design", label: "Custom Website Design" },
        { href: "/pricing", label: "Website Design Packages" },
      ]}
    />
  );
}
