import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './styles';

interface LoadMoreButtonProps {
  onPress: () => void;
}

const LoadMoreButton = ({ onPress }: LoadMoreButtonProps) => (
  <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.7}>
    <Text style={styles.text}>Load More</Text>
  </TouchableOpacity>
);

export default LoadMoreButton;
