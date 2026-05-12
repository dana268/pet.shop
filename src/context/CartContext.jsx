import { createContext, useEffect, useState } from "react";

import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from "../services/cartService";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);

  const fetchCart = async () => {
    try {
      const data = await getCart();

      setCart(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      fetchCart();
    }
  }, []);

  const addItemToCart = async (
    productId,
    quantity = 1
  ) => {
    const data = await addToCart(
      productId,
      quantity
    );

    setCart(data.cart);
  };

  const updateItemQuantity = async (
    productId,
    quantity
  ) => {
    const data = await updateCartItem(
      productId,
      quantity
    );

    setCart(data.cart);
  };

  const removeItemFromCart = async (
    productId
  ) => {
    const data = await removeFromCart(
      productId
    );

    setCart(data.cart);
  };

  const clearUserCart = async () => {
    await clearCart();

    setCart(null);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        fetchCart,
        addItemToCart,
        updateItemQuantity,
        removeItemFromCart,
        clearUserCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};