import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  TextInput,
  Button,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../redux/userSlice';
import UserCard from '../components/UserCard';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.users);

  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(5); // Pagination

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  // Search Logic
  const filteredUsers = items.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  //Pagination (Load More)
  const paginatedData = filteredUsers.slice(0, limit);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TextInput
          placeholder="Search users by name..."
          style={styles.searchBar}
          value={search}
          onChangeText={(text) => {
            setSearch(text);
            setLimit(5);
          }}
        />

        {status === 'loading' && items.length === 0 && (
          <ActivityIndicator size="large" color="#0000ff" />
        )}

        <FlatList
          data={paginatedData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <UserCard user={item} />}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          // Pagination (Load More)
          ListFooterComponent={() =>
            limit < filteredUsers.length ? (
              <View style={{ marginVertical: 20 }}>
                <Button
                  title="Load More"
                  onPress={() => setLimit((prev) => prev + 5)}
                  color="#007AFF"
                />
              </View>
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: { flex: 1, padding: 10, backgroundColor: '#f5f5f5' },
  searchBar: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
});
