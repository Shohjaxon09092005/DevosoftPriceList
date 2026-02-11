import { Box, Settings, Code, Wrench } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";

const OdooPage = () => (
  <div className="mx-auto min-h-screen max-w-5xl px-6 py-16 pb-24">
    <PageHeader
      icon={Box}
      title="Odoo ERP Solutions"
      subtitle="End-to-end enterprise resource planning for your business"
      pageNumber="04"
    />

    {/* Highlighted badge */}
    <div className="mb-8 rounded-xl border border-primary/20 bg-primary/5 px-6 py-4 text-center">
      <p className="font-heading text-sm font-bold text-primary">⭐ FEATURED SERVICE — Full Odoo ERP Ecosystem</p>
    </div>

    <div className="grid gap-6 md:grid-cols-2">
      <ServiceCard
        icon={Box}
        title="Odoo ERP Starter Pack"
        price="$2,000 – $10,000"
        timeline="7–10 days"
        highlighted
        delay={0.1}
        features={[
          { text: "CRM module" },
          { text: "Sales management" },
          { text: "Inventory control" },
          { text: "Invoicing & billing" },
        ]}
      />
      <ServiceCard
        icon={Settings}
        title="Business Customization"
        price="$4,000 – $25,000"
        delay={0.2}
        features={[
          { text: "Business process analysis" },
          { text: "Module configuration" },
          { text: "Uzbek language localization" },
          { text: "User roles and access control" },
        ]}
      />
      <ServiceCard
        icon={Code}
        title="Custom Module Development"
        price="From $1,000"
        delay={0.3}
        features={[
          { text: "HR & Payroll systems" },
          { text: "Warehouse management" },
          { text: "Clinics and restaurants" },
          { text: "Custom reports & dashboards" },
        ]}
      />
      <ServiceCard
        icon={Wrench}
        title="Support & Maintenance"
        price="$80 – $250 / mo"
        delay={0.4}
        features={[
          { text: "Bug fixing & troubleshooting" },
          { text: "System updates & patches" },
          { text: "User support & training" },
          { text: "Performance optimization" },
        ]}
      />
    </div>
  </div>
);

export default OdooPage;
