import AuthForm from '../../../components/auth/AuthForm';

export const metadata = { title: 'استعادة كلمة المرور' };

export default function ForgotPasswordPage() {
  return <AuthForm mode="forgot" />;
}
