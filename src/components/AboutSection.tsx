import { Target, Lightbulb, Award, Users } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "دقة عالية",
    description: "نستخدم أحدث الطابعات لضمان دقة الألوان والتفاصيل",
  },
  {
    icon: Lightbulb,
    title: "إبداع لا حدود له",
    description: "فريق تصميم محترف يحول أفكارك إلى تصاميم مبهرة",
  },
  {
    icon: Award,
    title: "جودة مضمونة",
    description: "نستخدم أفضل الخامات ونضمن رضاك التام",
  },
  {
    icon: Users,
    title: "خدمة عملاء متميزة",
    description: "فريق دعم متاح على مدار الساعة لمساعدتك",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <span className="text-accent font-medium mb-4 block">من نحن</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">رواد </span>
              <span className="text-gradient-cmyk">الطباعة الحديثة</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              منذ أكثر من عشر سنوات، نقدم في مؤسسة فنون خدمات طباعة متميزة تجمع بين 
              التكنولوجيا الحديثة والإبداع الفني. نفخر بأن نكون شريككم في النجاح من خلال 
              تقديم حلول طباعة مبتكرة تلبي جميع احتياجاتكم.
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative">
              {/* Main card */}
              <div className="bg-card rounded-3xl p-8 border border-border gradient-border">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-muted rounded-2xl p-6 text-center hover-lift">
                    <div className="text-4xl font-bold text-gradient-cmyk mb-2">+500</div>
                    <div className="text-muted-foreground">مشروع منجز</div>
                  </div>
                  <div className="bg-muted rounded-2xl p-6 text-center hover-lift">
                    <div className="text-4xl font-bold text-gradient-cmyk mb-2">+300</div>
                    <div className="text-muted-foreground">عميل سعيد</div>
                  </div>
                  <div className="bg-muted rounded-2xl p-6 text-center hover-lift">
                    <div className="text-4xl font-bold text-gradient-cmyk mb-2">+10</div>
                    <div className="text-muted-foreground">سنوات خبرة</div>
                  </div>
                  <div className="bg-muted rounded-2xl p-6 text-center hover-lift">
                    <div className="text-4xl font-bold text-gradient-cmyk mb-2">24/7</div>
                    <div className="text-muted-foreground">دعم متواصل</div>
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-2xl blur-xl animate-float" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-secondary/20 rounded-2xl blur-xl animate-float delay-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
