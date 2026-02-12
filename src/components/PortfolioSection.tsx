import { useState } from "react";
import { ExternalLink } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "لوحة محل إلكترونيات",
    category: "لوحات",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "أكواب مخصصة للشركات",
    category: "أكواب",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "كفرات هواتف مميزة",
    category: "كفرات",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "تيشيرتات فريق العمل",
    category: "ملابس",
    image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "تغليف سيارة دعائية",
    category: "سيارات",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    title: "هدايا ترويجية",
    category: "هدايا",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&h=400&fit=crop",
  },
];

const categories = ["الكل", "لوحات", "أكواب", "كفرات", "ملابس", "سيارات", "هدايا"];

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState("الكل");

  const filteredItems = activeCategory === "الكل" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-secondary font-medium mb-4 block">معرض الأعمال</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">نماذج من </span>
            <span className="text-gradient-cmyk">إبداعاتنا</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            مشاريع نفخر بتنفيذها لعملائنا الكرام
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-primary text-sm mb-2">{item.category}</span>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  {item.title}
                </h3>
                <button className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 transition-colors">
                  عرض التفاصيل
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
