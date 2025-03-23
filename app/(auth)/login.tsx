import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import { Link } from 'expo-router';

export default function LoginScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.onBackground }]}>
        Login Screen
      </Text>
      <Link href="/(tabs)/home" style={styles.link}>
        <Text style={[styles.linkText, { color: theme.colors.primary }]}>
          Go to Home
        </Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  link: {
    marginTop: 20,
    padding: 10,
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600',
  },
}); 