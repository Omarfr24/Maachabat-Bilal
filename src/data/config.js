export const BRAND = {
  name: 'معشبة بلال',
  latinName: 'Maachabat Bilal',
  tagline: 'من الطبيعة… إلى مائدتك',
  shortDescription:
    'منتجات غذائية طبيعية وخلطات تقليدية مختارة بعناية، مقدّمة بكل بساطة وشفافية لسكان المغرب.',
  announcement: 'منتجات طبيعية مختارة بعناية – التوصيل لجميع أنحاء المغرب',
  logoMark: 'مب',
};

export const CURRENCY = {
  code: 'MAD',
  symbol: 'د.م.',
  label: 'الدرهم المغربي',
};

export const DELIVERY = {
  fee: 35,
  estimatedDays: 'من 2 إلى 5 أيام عمل',
  note: 'معلومات التوصيل والتكلفة لأغراض العرض التجريبي فقط، وتُؤكد لاحقاً من طرف صاحب المتجر.',
};

export const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'الدفع عند الاستلام',
    description: 'ادفع نقداً لمندوب التوصيل عند استلام طلبك.',
    enabled: true,
  },
];

export const CONTACT = {
  phone: '+212 6XX XXX XXX',
  email: 'contact@maachabatbilal.example',
  address: 'المغرب – [تُضاف تفاصيل العنوان بعد تأكيدها من طرف العميل]',
  hours: 'الإثنين – السبت: 09:00 – 18:00',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    whatsapp: 'https://wa.me',
  },
};

export const ORDER_STATUSES = [
  { id: 'new', label: 'جديد', tone: 'info' },
  { id: 'confirming', label: 'قيد التأكيد', tone: 'warning' },
  { id: 'preparing', label: 'قيد التجهيز', tone: 'purple' },
  { id: 'shipped', label: 'تم الشحن', tone: 'blue' },
  { id: 'completed', label: 'مكتمل', tone: 'success' },
  { id: 'cancelled', label: 'ملغي', tone: 'danger' },
];

export const DEMO_NOTICE =
  'هذا عرض تجريبي للواجهة الأمامية فقط؛ لا تتم معالجة طلبات أو مدفوعات أو حسابات فعلية.';
