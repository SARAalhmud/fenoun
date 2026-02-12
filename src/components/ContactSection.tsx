import { Phone, Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser'; // تأكد من تثبيت المكتبة: npm install @emailjs/browser

const contactInfo = [
  { icon: Phone, title: "اتصل بنا", value: " +90 538 548 70 06", color: "primary" },
  { icon: Mail, title: "البريد الإلكتروني", value: "info@funoon.sa", color: "secondary" },
  { icon: MapPin, title: "العنوان", value: "مدينة الباب الجمهورية العربية السورية", color: "accent" },
  { icon: Clock, title: "ساعات العمل", value: "السبت - الخميس: 9ص - 9م", color: "primary" },
];

const ContactSection = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);

    // ربط EmailJS
    emailjs.sendForm(
      'service_daacwx8',   // ضع الـ Service ID هنا
      'template_1hsznyl',  // ضع الـ Template ID هنا
      formRef.current,
      'mXYLR84AiuF1tqkxn'    // ضع الـ Public Key هنا
    )
    .then(() => {
      toast({
        title: "تم إرسال رسالتك بنجاح!",
        description: "سنتواصل معك في أقرب وقت ممكن",
      });
      formRef.current?.reset(); // تفريغ الحقول
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      toast({
        variant: "destructive",
        title: "فشل الإرسال",
        description: "حدث خطأ غير متوقع، يرجى المحاولة لاحقاً",
      });
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30 relative overflow-hidden text-right" dir="rtl">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">تواصل معنا</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">نحن هنا </span>
            <span className="text-gradient-cmyk">لمساعدتك</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            لديك استفسار أو تريد طلب عرض سعر؟ تواصل معنا الآن
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info) => (
              <div key={info.title} className="flex items-center gap-4 p-6 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all duration-300">
                <div className={`w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center`}>
                  <info.icon className={`w-6 h-6 text-primary`} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{info.title}</h3>
                  <p className="text-muted-foreground">{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-3xl p-8 border border-border">
            <h3 className="font-display text-2xl font-bold mb-6 text-foreground">أرسل رسالتك</h3>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  name="user_name" // تأكد أن هذا الاسم يطابق الموجود في Template EmailJS
                  placeholder="الاسم الكامل"
                  required
                  className="bg-muted border-border focus:border-primary"
                />
                <Input
                  name="user_phone"
                  type="tel"
                  placeholder="رقم الجوال"
                  required
                  className="bg-muted border-border focus:border-primary"
                />
              </div>
              <Input
                name="user_email"
                type="email"
                placeholder="البريد الإلكتروني"
                required
                className="bg-muted border-border focus:border-primary"
              />
              <Textarea
                name="message"
                placeholder="رسالتك..."
                rows={5}
                required
                className="bg-muted border-border focus:border-primary resize-none"
              />
              <Button type="submit" variant="default" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="ml-2 w-5 h-5 animate-spin" />
                ) : (
                  <Send className="ml-2 w-5 h-5" />
                )}
                {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;