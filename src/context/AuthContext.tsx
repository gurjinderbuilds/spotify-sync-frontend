import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  display_name: string;
  email: string;
  images: { url: string }[];
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('spotify_token'));
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (token) {
      // Mock fetch user profile
      setIsLoading(true);
      setTimeout(() => {
        setUser({
          id: '123',
          display_name: 'Spotify User',
          email: 'user@example.com',
          images: [{ url: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png' }]
        });
        setIsLoading(false);
      }, 1000);
    }
  }, [token]);

  const login = (newToken: string) => {
    localStorage.setItem('spotify_token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('spotify_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
