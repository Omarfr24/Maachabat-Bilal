import AnnouncementBar from '../../components/layout/AnnouncementBar';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

export default function StoreLayout({ children }) {
  return (
    <div className="site-shell">
      <AnnouncementBar />
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  );
}
