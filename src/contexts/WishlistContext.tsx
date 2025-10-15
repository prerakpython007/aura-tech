import React, { createContext, useContext } from "react";

type WishlistContextType = {
  getWishlistCount: () => number;
  isLoading: boolean;
};

const WishlistContext = createContext<WishlistContextType>({
  getWishlistCount: () => 0,
  isLoading: false,
});

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Replace with your actual logic
  const value = {
    getWishlistCount: () => 2,
    isLoading: false,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
