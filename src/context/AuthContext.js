import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLoggedInUser();
  }, []);

  const checkLoggedInUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error('Failed to load user', e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      // In a real app we would check credentials against a database
      // Here we just check if a user with this email exists in AsyncStorage
      const usersData = await AsyncStorage.getItem('users');
      let users = usersData ? JSON.parse(usersData) : [];
      
      const foundUser = users.find(u => u.email === email && u.password === password);
      if (foundUser) {
        // Omit password from logged in session state
        const sessionUser = { name: foundUser.name, email: foundUser.email, id: foundUser.id };
        setUser(sessionUser);
        await AsyncStorage.setItem('user', JSON.stringify(sessionUser));
        return { success: true };
      } else {
        return { success: false, error: 'Invalid email or password' };
      }
    } catch (e) {
      console.error('Login error', e);
      return { success: false, error: 'Failed to login' };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const usersData = await AsyncStorage.getItem('users');
      let users = usersData ? JSON.parse(usersData) : [];

      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        return { success: false, error: 'Email already exists' };
      }

      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password // Stored only in "database" (AsyncStorage)
      };

      users.push(newUser);
      await AsyncStorage.setItem('users', JSON.stringify(users));

      // Auto login after signup
      const sessionUser = { name: newUser.name, email: newUser.email, id: newUser.id };
      setUser(sessionUser);
      await AsyncStorage.setItem('user', JSON.stringify(sessionUser));
      
      return { success: true };
    } catch (e) {
      console.error('Signup error', e);
      return { success: false, error: 'Failed to create account' };
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      await AsyncStorage.removeItem('user');
    } catch (e) {
      console.error('Logout error', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
