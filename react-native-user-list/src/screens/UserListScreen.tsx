import React, { useCallback } from 'react';
import { View, FlatList, ActivityIndicator, Text } from 'react-native';
import { useUserList } from '../hooks/useUserList';
import { User } from '../types/user';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import LoadMoreButton from '../components/LoadMoreButton';
import EmptyState from '../components/EmptyState';
import { styles } from './UserListScreen.styles';

const UserListScreen = () => {
  const {
    visibleUsers,
    searchQuery,
    error,
    hasMore,
    showError,
    showLoading,
    handleSearch,
    handleLoadMore,
  } = useUserList();

  const renderItem = useCallback(
    ({ item }: { item: User }) => <UserCard user={item} />,
    []
  );

  const keyExtractor = useCallback((item: User) => item.id.toString(), []);

  if (showError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SearchBar value={searchQuery} onChangeText={handleSearch} />
      {showLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#4a6fa5" />
        </View>
      ) : (
        <FlatList
          data={visibleUsers}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          removeClippedSubviews
          ListEmptyComponent={<EmptyState />}
          ListFooterComponent={
            hasMore ? <LoadMoreButton onPress={handleLoadMore} /> : null
          }
        />
      )}
    </View>
  );
};

export default UserListScreen;
