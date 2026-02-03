import React from 'react';
import { View, Button, Platform } from 'react-native';

export default function App() {
  const sendNotification = () => {
    if (Platform.OS === 'web') {
      if (Notification.permission === 'granted') {
        new Notification('Hello Benitha', { body: 'This is a test notification!' });
      } else {
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            new Notification('Hello Benitha', { body: 'This is a test notification!' });
          }
        });
      }
    } else {
      // For mobile (Expo Go)
      import('expo-notifications').then(Notifications => {
        Notifications.scheduleNotificationAsync({
          content: {
            title: 'Hello Benitha',
            body: 'This is a test notification!',
          },
          trigger: null,
        });
      });
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Send Notification" onPress={sendNotification} />
    </View>
  );
}
