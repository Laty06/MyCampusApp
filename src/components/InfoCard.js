import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function InfoCard({ title, content, icon }) {
  return (
    <Card style={styles.card}>
      <MaterialCommunityIcons
        name={icon}
        size={36}
        color="#6200ee"
        style={styles.icon}
      />

      <Text variant="titleMedium">{title}</Text>
      <Text variant="bodyMedium">{content}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 14,
    marginVertical: 10,
    elevation: 3,
  },
  icon: {
    marginBottom: 8,
  },
});
