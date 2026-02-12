import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold">ف</span>
            </div>
            <span className="font-display text-xl font-bold text-gradient-cmyk">فنون</span>
          </div>
          
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            صُنع بـ <Heart className="w-4 h-4 text-primary fill-primary" /> في مؤسسة فنون للطباعة
          </p>
          
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
