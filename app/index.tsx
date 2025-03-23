import { Redirect } from 'expo-router';

export default function Index() {
  // For now, redirect to the auth flow
  // Later, we'll add authentication state check here
  return <Redirect href="/(auth)/login" />;
} 