import React from 'react';
import { View, TextInput } from 'react-native';
import { styles } from './styles';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

const SearchBar = ({ value, onChangeText }: SearchBarProps) => (
  <View style={styles.container}>
    <TextInput
      style={styles.input}
      placeholder="Search users by name..."
      placeholderTextColor="#9ca3af"
      value={value}
      onChangeText={onChangeText}
      autoCapitalize="none"
      autoCorrect={false}
    />
  </View>
);

export default SearchBar;
