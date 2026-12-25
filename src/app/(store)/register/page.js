import AuthForm from '../../../components/auth/AuthForm';

export const metadata = { title: 'إنشاء حساب' };

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
