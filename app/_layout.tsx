import { Stack } from "expo-router";
import { setupNotifications } from "../src/config/notifications.config";
import { NotificationProvider } from "../src/context/NotificationContext";

setupNotifications();

export default function RootLayout() {
  return (
    <NotificationProvider>
      <Stack />
    </NotificationProvider>
  );
}
