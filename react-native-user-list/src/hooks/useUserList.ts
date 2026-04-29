import { useEffect, useCallback, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { fetchUsers, hydrateCachedUsers, setSearchQuery, loadMore } from "../redux/usersSlice";

export const useUserList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading, error, searchQuery, visibleCount } = useSelector(
    (state: RootState) => state.users,
  );

  useEffect(() => {
    dispatch(hydrateCachedUsers()).then(() => {
      dispatch(fetchUsers());
    });
  }, [dispatch]);

  const handleSearch = useCallback(
    (text: string) => dispatch(setSearchQuery(text)),
    [dispatch],
  );

  const handleLoadMore = useCallback(() => dispatch(loadMore()), [dispatch]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const query = searchQuery.toLowerCase();
    return users.filter((user) => user.name.toLowerCase().includes(query));
  }, [users, searchQuery]);

  const visibleUsers = useMemo(
    () => filteredUsers.slice(0, visibleCount),
    [filteredUsers, visibleCount],
  );

  const hasMore = visibleCount < filteredUsers.length;
  const showError = !loading && error && users.length === 0;
  const showLoading = loading && users.length === 0;

  return {
    visibleUsers,
    searchQuery,
    error,
    hasMore,
    showError,
    showLoading,
    handleSearch,
    handleLoadMore,
  };
};
