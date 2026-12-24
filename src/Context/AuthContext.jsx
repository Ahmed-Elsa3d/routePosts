import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export function AuthContextProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [userId, setUserId] = useState();

  function setTokenData(tokenData) {
    localStorage.setItem("token", tokenData);
    setToken(tokenData);
  }
  function removeToken() {
    localStorage.removeItem("token");
    setToken(null);
  }
  useEffect(() => {
    if (localStorage.getItem("token")) {
      AddUserId(localStorage.getItem("token"));
    }
  }, []);
  function AddUserId(token) {
    const data = jwtDecode(token);
    setUserId(data.user);
  }

  return (
    <AuthContext.Provider value={{ token, setTokenData, removeToken, userId }}>
      {children}
    </AuthContext.Provider>
  );
}
