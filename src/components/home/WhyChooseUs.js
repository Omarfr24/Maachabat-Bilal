import { Banknote, ClipboardList, ShieldCheck, Sparkles } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'اختيار المنتجات بعناية',
    text: 'تشكيلة مختارة من المنتجات الطبيعية، مع فرز وتعبئة تهتم بالجودة والمظهر.',
  },
  {
    icon: ClipboardList,
    title: 'معلومات واضحة عن المنتجات',
    text: 'المكوّنات، الوزن، وطريقة الاستخدام المقترحة معروضة بوضوح على كل صفحة منتج.',
  },
  {
    icon: ShieldCheck,
    title: 'سهولة الطلب',
    text: 'تصفّح، أضف إلى السلة، وأكمل طلبك في خطوات قليلة دون الحاجة إلى إنشاء حساب.',
  },
  {
    icon: Banknote,
    title: 'الدفع عند الاستلام',
    text: 'اختر منتجاتك وادفع نقداً عند استلام الطلب، بكل بساطة واطمئنان.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-sm">
      <div className="container">
        <SectionHeading
          eyebrow="لماذا معشبة بلال"
          title="تجربة بسيطة وموثوقة"
          subtitle="نركز على الوضوح والراحة في كل خطوة، من اختيار المنتج حتى الاستلام."
        />
        <div className="features-grid">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="feature-card">
                <div className="feature-icon"><Icon size={23} /></div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
