import AuthForm from '../../../components/auth/AuthForm';

export const metadata = { title: 'تسجيل الدخول' };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
