import { 
  Store, 
  Coffee, 
  Smartphone, 
  Gift, 
  Car, 
  Shirt,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Store,
    title: "لوحات المحلات",
    description: "لوحات إعلانية ضوئية وعادية بأعلى جودة للمحلات والشركات",
    color: "primary",
  },
  {
    icon: Coffee,
    title: "طباعة الأكواب",
    description: "أكواب مخصصة بتصاميم فريدة للهدايا والدعاية",
    color: "secondary",
  },
  {
    icon: Smartphone,
    title: "كفرات الجوال",
    description: "كفرات هواتف بتصاميم حصرية وألوان ثابتة",
    color: "accent",
  },
  {
    icon: Gift,
    title: "هدايا مخصصة",
    description: "هدايا دعائية وشخصية مطبوعة بأفكارك الخاصة",
    color: "primary",
  },
  {
    icon: Car,
    title: "طباعة السيارات",
    description: "ستيكرات وتغليف سيارات بتصاميم احترافية",
    color: "secondary",
  },
  {
    icon: Shirt,
    title: "طباعة الملابس",
    description: "تيشيرتات وملابس مطبوعة بتقنيات متعددة",
    color: "accent",
  },
  {
    icon: Smartphone, // سنغير الأيقونة في الخطوة التالية لشيء برمجي
    title: "تطوير البرمجيات",
    description: "بناء مواقع وتطبيقات ويب احترافية مخصصة لخدمة أعمالك",
    color: "secondary", // أو أضف لون جديد
  },
];

const getColorClasses = (color: string) => {
  switch (color) {
    case "primary":
      return {
        iconBg: "bg-primary/10",
        iconText: "text-primary",
        hoverGlow: "hover:shadow-[0_0_30px_hsl(330_100%_50%/0.3)]",
      };
    case "secondary":
      return {
        iconBg: "bg-secondary/10",
        iconText: "text-secondary",
        hoverGlow: "hover:shadow-[0_0_30px_hsl(180_100%_45%/0.3)]",
      };
    case "accent":
      return {
        iconBg: "bg-accent/10",
        iconText: "text-accent",
        hoverGlow: "hover:shadow-[0_0_30px_hsl(45_100%_55%/0.3)]",
      };
    default:
      return {
        iconBg: "bg-primary/10",
        iconText: "text-primary",
        hoverGlow: "hover:shadow-[0_0_30px_hsl(330_100%_50%/0.3)]",
      };
  }
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">خدماتنا المميزة</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient-cmyk">نطبع كل شيء</span>
            <br />
            <span className="text-foreground">بإبداع لا حدود له</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            نقدم مجموعة واسعة من خدمات الطباعة الحديثة بأعلى جودة وأسرع وقت
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            return (
              <div
                key={service.title}
                className={`group p-8 rounded-2xl bg-card border border-border transition-all duration-500 hover:-translate-y-2 ${colors.hoverGlow} gradient-border`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 rounded-xl ${colors.iconBg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <service.icon className={`w-8 h-8 ${colors.iconText}`} />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>

              <a 
  href="https://wa.me/905366013038" 
  target="_blank" 
  rel="noopener noreferrer"
  className="group/btn inline-flex items-center p-0 h-auto text-primary hover:text-primary/80 transition-colors"
>
  <span>اطلب الآن</span>
  <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover/btn:-translate-x-1" />
</a>
                 
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
