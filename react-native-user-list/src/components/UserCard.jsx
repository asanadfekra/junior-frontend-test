import React from 'react';
import { Card, Text, Avatar } from 'react-native-paper';
import { StyleSheet } from 'react-native';

// Reusable UserCard using Paper UI
const UserCard = ({ user }) => (
  <Card style={styles.card}>
    <Card.Title
      title={user.name}
      subtitle={user.email}
      left={(props) => <Avatar.Icon {...props} icon="account" size={40} />}
    />
    <Card.Content>
      <Text variant="bodyMedium" style={styles.address}>
         {user.addressString}
      </Text>
    </Card.Content>
  </Card>
);

const styles = StyleSheet.create({
  card: { marginVertical: 8, marginHorizontal: 16, elevation: 3, backgroundColor: '#fff' },
  address: { color: '#666', marginTop: 4 }
});

export default UserCard;