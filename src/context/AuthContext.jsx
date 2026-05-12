import { createContext, useState } from "react";
import { login, register } from "../services/authService";

export const AuthContext = createContext();

const getSavedUser = () => {
  const savedUser = localStorage.getItem("user");
  return savedUser ? JSON.parse(savedUser) : null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getSavedUser);

  const loginUser = async (userData) => {
    const data = await login(userData);

    const userInfo = {
      ...data.user,
      token: data.token,
    };

    localStorage.setItem("user", JSON.stringify(userInfo));
    setUser(userInfo);

    return userInfo;
  };

  const registerUser = async (userData) => {
    const data = await register(userData);

    const userInfo = {
      ...data.user,
      token: data.token,
    };

    localStorage.setItem("user", JSON.stringify(userInfo));
    setUser(userInfo);

    return userInfo;
  };

  const logoutUser = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, registerUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};