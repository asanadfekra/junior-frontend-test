import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

interface EmptyStateProps {
  message?: string;
}

const EmptyState = ({ message = 'No users found.' }: EmptyStateProps) => (
  <View style={styles.container}>
    <Text style={styles.emoji}>🔍</Text>
    <Text style={styles.text}>{message}</Text>
  </View>
);

export default EmptyState;
