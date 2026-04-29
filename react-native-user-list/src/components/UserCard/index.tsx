import React from 'react';
import { View, Text } from 'react-native';
import { User } from '../../types/user';
import { styles } from './styles';

interface UserCardProps {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => (
  <View style={styles.card}>
    <Text style={styles.name}>{user.name}</Text>
    <Text style={styles.email}>{user.email}</Text>
    <Text style={styles.address}>{user.address}</Text>
  </View>
);

export default React.memo(UserCard);
