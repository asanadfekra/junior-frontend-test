import { ApiUser, User } from '../types/user';

// Flatten the nested API shape into what the UI actually needs
export const transformUser = (apiUser: ApiUser): User => ({
  id: apiUser.id,
  name: apiUser.name,
  email: apiUser.email,
  address: `${apiUser.address.street}, ${apiUser.address.city}, ${apiUser.address.zipcode}`,
});
