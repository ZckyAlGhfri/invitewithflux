import LoginForm from '@/components/LoginForm';

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const initialError = typeof params?.error === 'string' ? params.error : '';
  return <LoginForm initialError={initialError} />;
}