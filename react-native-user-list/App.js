import React, { useEffect, useState } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { Provider as PaperProvider, Searchbar, ActivityIndicator, Button, Text } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider as ReduxProvider, useDispatch, useSelector } from 'react-redux';
import { store } from './src/redux/store';
import { fetchUsers } from './src/redux/userSlice';
import UserCard from './src/components/UserCard';

const MainApp = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.users);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Filter users by name
  const filteredUsers = items.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination logic
  const paginatedData = filteredUsers.slice(0, visibleCount);

  return (
    <SafeAreaView style={styles.container}>
      <Searchbar
        placeholder="Search users by name..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />

      {status === 'loading' && (
        <ActivityIndicator animating={true} color="#6200ee" style={{ marginTop: 20 }} />
      )}

      {status === 'failed' && (
        <View style={styles.center}>
          <Text style={{ marginBottom: 10 }}>{error}</Text>
          <Button mode="outlined" onPress={() => dispatch(fetchUsers())}>Retry</Button>
        </View>
      )}

      {/*  Optimized FlatList */}
      <FlatList
        data={paginatedData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <UserCard user={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        initialNumToRender={10}
        windowSize={5}
        ListFooterComponent={() => (
          visibleCount < filteredUsers.length && (
            <Button 
              mode="contained" 
              onPress={() => setVisibleCount(prev => prev + 5)}
              style={styles.loadMore}
            >
              Load More
            </Button>
          )
        )}
      />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <ReduxProvider store={store}>
      <SafeAreaProvider>
        <PaperProvider>
          <MainApp />
        </PaperProvider>
      </SafeAreaProvider>
    </ReduxProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  searchBar: { margin: 16, borderRadius: 12, backgroundColor: '#fff' },
  loadMore: { margin: 20, alignSelf: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});