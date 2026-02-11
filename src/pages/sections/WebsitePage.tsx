import { Globe, Layout, ShoppingCart } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";

const WebsitePage = () => (
  <div className="mx-auto min-h-screen max-w-5xl px-6 py-16 pb-24">
    <PageHeader
      icon={Globe}
      title="Website Development"
      subtitle="From landing pages to full-scale e-commerce platforms"
      pageNumber="02"
    />

    <div className="grid gap-6 md:grid-cols-3">
      <ServiceCard
        icon={Layout}
        title="Landing Page"
        price="$500 – $2,000"
        timeline="5–7 days"
        delay={0.1}
        features={[
          { text: "Custom UI/UX design" },
          { text: "Responsive layout" },
          { text: "Contact form & Telegram integration" },
          { text: "Basic SEO optimization" },
        ]}
      />
      <ServiceCard
        icon={Globe}
        title="Corporate Website"
        price="$1,000 – $3,000"
        timeline="10–14 days"
        delay={0.2}
        highlighted
        features={[
          { text: "5–10 pages" },
          { text: "Admin panel" },
          { text: "Services & news sections" },
          { text: "SEO friendly architecture" },
        ]}
      />
      <ServiceCard
        icon={ShoppingCart}
        title="E-Commerce Website"
        price="$1,500 – $5,000"
        timeline="14–21 days"
        delay={0.3}
        features={[
          { text: "Product catalog" },
          { text: "Shopping cart & checkout" },
          { text: "Online payment integration" },
          { text: "Order management dashboard" },
        ]}
      />
    </div>
  </div>
);

export default WebsitePage;
