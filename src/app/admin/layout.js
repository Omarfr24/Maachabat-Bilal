import AdminShell from '../../components/admin/AdminShell';

export const metadata = {
  title: 'لوحة التحكم',
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
