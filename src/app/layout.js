import { Tajawal } from 'next/font/google';
import { StoreProvider } from '../context/StoreContext';
import ToastHost from '../components/common/ToastHost';
import './globals.css';

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'معشبة بلال | منتجات طبيعية مختارة بعناية',
    template: '%s | معشبة بلال',
  },
  description:
    'متجر مغربي للمنتجات الغذائية الطبيعية والخلطات التقليدية والفواكه المجففة والمكملات النباتية. الدفع عند الاستلام.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body>
        <StoreProvider>
          {children}
          <ToastHost />
        </StoreProvider>
      </body>
    </html>
  );
}
