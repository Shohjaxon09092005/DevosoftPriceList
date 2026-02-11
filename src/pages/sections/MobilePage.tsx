import { Smartphone, Layers, Palette } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";

const MobilePage = () => (
  <div className="mx-auto min-h-screen max-w-5xl px-6 py-16 pb-24">
    <PageHeader
      icon={Smartphone}
      title="Mobile App Development"
      subtitle="Cross-platform applications for Android & iOS"
      pageNumber="05"
    />

    <div className="mx-auto max-w-2xl">
      <ServiceCard
        icon={Smartphone}
        title="Android & iOS Applications"
        price="$2,000 – $10,000"
        highlighted
        delay={0.1}
        features={[
          { text: "Flutter & React Native" },
          { text: "Modern UI/UX design" },
          { text: "Scalable architecture" },
          { text: "API integration" },
          { text: "Push notifications" },
          { text: "App Store & Play Store publishing" },
        ]}
      />
    </div>

    <div className="mt-10 grid grid-cols-2 gap-6">
      {[
        {
          icon: Layers,
          title: "Cross-Platform",
          desc: "One codebase for both Android and iOS, reducing time and cost significantly.",
        },
        {
          icon: Palette,
          title: "Premium Design",
          desc: "Pixel-perfect interfaces following Material Design and iOS Human Interface guidelines.",
        },
      ].map((item, i) => (
        <div key={i} className="rounded-xl border border-border bg-card p-6">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <item.icon className="h-5 w-5 text-primary" />
          </div>
          <h4 className="mb-2 font-heading text-base font-bold text-foreground">{item.title}</h4>
          <p className="text-sm text-muted-foreground">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default MobilePage;
