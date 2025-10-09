//

import { useEffect, useState } from "react";
import type { iChildren, iUser, iUserData } from "../types";
import { API_PATHS } from "../utils/apiPaths";
import axiosInstance from "../utils/axiosInstance";
import UserContext from "./userContext";

export default function UserProvider({ children }: iChildren) {
  const [user, setUser] = useState<iUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) return;
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const res = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
        setUser(res.data);
      } catch (error) {
        console.error("Error from userProvider", error);
        clearUser();
      } finally {
        setLoading(false);
      }
    })();

    //
  }, [user]);

  const updateUser = (userData: iUserData) => {
    setUser(userData.user);
    localStorage.setItem("token", userData.token);
    setLoading(false);
  };

  const clearUser = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <UserContext.Provider value={{ user, loading, updateUser, clearUser }}>
      {children}
    </UserContext.Provider>
  );
}
