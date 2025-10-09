//

// userContext.ts
import { createContext } from "react";
import type { iUser, iUserData } from "../types";

export interface IUserContext {
  user: iUser | null;
  loading: boolean;
  updateUser: (userData: iUserData) => void;
  clearUser: () => void;
}

// Default value should match the type shape
const UserContext = createContext<IUserContext | null>(null);

export default UserContext;
