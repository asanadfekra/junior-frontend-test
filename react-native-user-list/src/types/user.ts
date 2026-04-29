// Raw shape from JSONPlaceholder /users endpoint
export interface ApiUser {
  id: number;
  name: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// Cleaned-up shape used across the app
export interface User {
  id: number;
  name: string;
  email: string;
  address: string;
}

export interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  visibleCount: number;
}
