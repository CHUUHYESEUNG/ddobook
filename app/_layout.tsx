import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="add-book" />
      <Stack.Screen name="book/[id]" />
      <Stack.Screen name="create-quote" />
    </Stack>
  );
}
