import { Users, BarChart3, ClipboardList, TrendingUp } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";

const CrmPage = () => (
  <div className="mx-auto min-h-screen max-w-5xl px-6 py-16 pb-24">
    <PageHeader
      icon={Users}
      title="CRM & Business Automation"
      subtitle="Custom solutions to streamline your business operations"
      pageNumber="03"
    />

    <div className="mx-auto max-w-2xl">
      <ServiceCard
        icon={Users}
        title="Custom CRM System"
        price="$1,200 – $3,000"
        timeline="15–30 days"
        highlighted
        delay={0.1}
        features={[
          { text: "Customer database management" },
          { text: "Sales and order tracking" },
          { text: "Employee performance monitoring" },
          { text: "Reports and analytics dashboard" },
          { text: "Role-based access control" },
          { text: "Integration with existing tools" },
        ]}
      />
    </div>

    <div className="mt-10 grid grid-cols-3 gap-6">
      {[
        { icon: ClipboardList, label: "Order Tracking", desc: "Real-time pipeline" },
        { icon: BarChart3, label: "Analytics", desc: "Data-driven insights" },
        { icon: TrendingUp, label: "Growth", desc: "Scale with ease" },
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <item.icon className="h-5 w-5 text-primary" />
          </div>
          <h4 className="mb-1 font-heading text-sm font-bold text-foreground">{item.label}</h4>
          <p className="text-xs text-muted-foreground">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default CrmPage;
