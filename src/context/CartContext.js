"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [canOrder, setCanOrder] = useState(false);
  const [deliveryFee, setDeliveryFee] = useState(0);

  const lateOrderLoc = [
    { locName: "Malir Cant", charges: 220 },
    { locName: "Landhi", charges: 240 },
    { locName: "Model Colony", charges: 240 },
    { locName: "Malir", charges: 220 },
    { locName: "Quaidabad", charges: 220 },
    { locName: "Saadi Town", charges: 280 },
    { locName: "Shah Latif Town", charges: 270 },
    { locName: "Jinnah Avenue", charges: 240 },
    { locName: "Gulzar-e-Hijri", charges: 360 },
    { locName: "Saudabad", charges: 300 },
    { locName: "Zaman Town", charges: 390 },
    { locName: "Shah Faisal Colony", charges: 420 },
    { locName: "Khokhrapar", charges: 360 },
  ];

  const earlyOrderLoc = [
    { locName: "Korangi", charges: 450 },
    { locName: "Gulberg", charges: 480 },
    { locName: "Gulshan-e-Iqbal", charges: 540 },
    { locName: "Gulshan-e-Johar", charges: 350 },
    { locName: "Mehran Town", charges: 480 },
    { locName: "Liaquatabad", charges: 540 },
    { locName: "FB Area", charges: 600 },
    { locName: "Azizabad", charges: 600 },
    { locName: "Bahadurabad", charges: 540 },
    { locName: "Bilal Colony", charges: 600 },
    { locName: "North Nazimabad", charges: 600 },
    { locName: "Buffer Zone", charges: 600 },
    { locName: "PECHS", charges: 600 },
    { locName: "Gadap Town (rural)", charges: 600 },
    { locName: "Nazimabad", charges: 650 },
    { locName: "SITE Area", charges: 600 },
    { locName: "New Karachi", charges: 650 },
    { locName: "North Karachi", charges: 700 },
    { locName: "Clifton", charges: 600 },
    { locName: "DHA", charges: 600 },
    { locName: "DHA Phases 1–8", charges: 600 },
  ];

  const checkOrder = () => {
    const currentTime = new Date().getHours();
    let orderAllowed = false;
    let fee = 0;

    // Check lateOrderLoc
    for (const loc of lateOrderLoc) {
      if (location === loc.locName) {
        if (currentTime < 20) {
          orderAllowed = true;
          fee = loc.charges !== null ? loc.charges : 'Will be shared on confirmation';
        }
        break;
      }
    }

    // Check earlyOrderLoc
    for (const loc of earlyOrderLoc) {
      if (location === loc.locName) {
        if (currentTime < 16) {
          orderAllowed = true;
          fee = loc.charges !== null ? loc.charges : 'Will be shared on confirmation';
        }
        break;
      }
    }

    setCanOrder(orderAllowed);
    setDeliveryFee(fee);
  };

  useEffect(() => {
    if (location) {
      checkOrder();
    }
  }, [location]);

  const addToCart = (item, quantity) => {
    if (quantity < 1) return;
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.name === item.name);
      if (existingItem) {
        return prevItems.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prevItems, { ...item, quantity }];
    });
  };

  const updateQuantity = (name, quantity) => {
    if (quantity < 1) {
      removeFromCart(name);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.name === name ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = (name) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.name !== name));
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        isCartOpen,
        setIsCartOpen,
        location,
        setLocation,
        canOrder,
        deliveryFee,
        checkOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
