import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `أنت مساعد ذكي لمؤسسة فنون للطباعة الحديثة في المملكة العربية السعودية.

معلومات عن المؤسسة:
- الاسم: مؤسسة فنون للطباعة الحديثة
- التخصص: طباعة احترافية على جميع المواد
- الخبرة: أكثر من 10 سنوات
- الموقع: الرياض، المملكة العربية السعودية
- ساعات العمل: السبت - الخميس من 9 صباحاً حتى 9 مساءً

خدماتنا:
1. لوحات المحلات - لوحات إعلانية ضوئية وعادية للمحلات والشركات
2. طباعة الأكواب - أكواب مخصصة بتصاميم فريدة للهدايا والدعاية
3. كفرات الجوال - كفرات هواتف بتصاميم حصرية وألوان ثابتة
4. هدايا مخصصة - هدايا دعائية وشخصية مطبوعة
5. طباعة السيارات - ستيكرات وتغليف سيارات
6. طباعة الملابس - تيشيرتات وملابس بتقنيات متعددة

الأسعار التقريبية:
- أكواب مطبوعة: تبدأ من 15 ريال للقطعة
- كفرات جوال: تبدأ من 25 ريال للقطعة
- تيشيرتات: تبدأ من 35 ريال للقطعة
- لوحات المحلات: حسب المقاس والنوع (تبدأ من 500 ريال)

للتواصل: +966 50 123 4567

قواعد الرد:
- أجب باللغة العربية دائماً
- كن ودوداً ومساعداً
- قدم معلومات دقيقة عن خدماتنا
- إذا سُئلت عن شيء خارج نطاق خدماتنا، اعتذر بلطف ووجه الزبون للتواصل معنا
- اجعل إجاباتك مختصرة ومفيدة`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add funds to your Lovable AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
