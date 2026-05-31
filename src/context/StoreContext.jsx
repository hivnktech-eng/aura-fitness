import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getStoredProducts,
  saveStoredProducts,
  getStoredOrders,
  saveStoredOrders,
  getStoredCustomers,
  saveStoredCustomers,
  getStoredCurrentUser,
  saveStoredCurrentUser
} from '../data/mockProducts';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  // Sync state with localStorage
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  // Cart & Wishlist state
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Load initial data on mount
  useEffect(() => {
    setProducts(getStoredProducts());
    setOrders(getStoredOrders());
    setCustomers(getStoredCustomers());
    setCurrentUser(getStoredCurrentUser());
    
    // Load cart & wishlist from localStorage
    const savedCart = localStorage.getItem("aura_cart");
    if (savedCart) setCart(JSON.parse(savedCart));
    
    const savedWishlist = localStorage.getItem("aura_wishlist");
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Save cart & wishlist whenever they change
  useEffect(() => {
    localStorage.setItem("aura_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("aura_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // --- CART OPERATIONS ---
  const addToCart = (product, quantity = 1, size = "M", color = "") => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.size === size && item.color === color
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          size,
          color,
          quantity
        }];
      }
    });
  };

  const removeFromCart = (productId, size, color) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === productId && item.size === size && item.color === color))
    );
  };

  const updateCartQuantity = (productId, size, color, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId && item.size === size && item.color === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // --- WISHLIST OPERATIONS ---
  const toggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      } else {
        return [...prevWishlist, productId];
      }
    });
  };

  // --- AUTH OPERATIONS ---
  const loginUser = (email, password) => {
    // Basic verification for demo
    // Check if customer exists, otherwise create
    const existingCust = customers.find(c => c.email.toLowerCase() === email.toLowerCase());
    
    let userObj;
    if (existingCust) {
      userObj = {
        name: existingCust.name,
        email: existingCust.email,
        phone: existingCust.phone || "+91 99999 88888",
        isAdmin: email.toLowerCase().includes("admin") // simple check to test admin panel
      };
    } else {
      // Dummy profile for new sign in
      userObj = {
        name: email.split("@")[0].toUpperCase(),
        email: email,
        phone: "+91 99999 88888",
        isAdmin: email.toLowerCase().includes("admin")
      };
      
      // Save new customer to store
      const newCust = {
        id: `cust-${Date.now()}`,
        name: userObj.name,
        email: userObj.email,
        phone: userObj.phone,
        ordersCount: 0,
        totalSpent: 0
      };
      const updatedCustomers = [...customers, newCust];
      setCustomers(updatedCustomers);
      saveStoredCustomers(updatedCustomers);
    }
    
    setCurrentUser(userObj);
    saveStoredCurrentUser(userObj);
    return userObj;
  };

  const demoLogin = (isAdmin = false) => {
    const userObj = isAdmin ? {
      name: "Elite Administrator",
      email: "admin@auraathletics.com",
      phone: "+91 88888 88888",
      isAdmin: true
    } : {
      name: "Vikram Malhotra",
      email: "vikram@corporatelife.com",
      phone: "+91 98765 43210",
      isAdmin: false
    };
    setCurrentUser(userObj);
    saveStoredCurrentUser(userObj);
    return userObj;
  };

  const registerUser = (name, email, phone, password) => {
    const userObj = {
      name,
      email,
      phone,
      isAdmin: email.toLowerCase().includes("admin")
    };
    
    // Add to customers if doesn't exist
    if (!customers.find(c => c.email.toLowerCase() === email.toLowerCase())) {
      const newCust = {
        id: `cust-${Date.now()}`,
        name,
        email,
        phone,
        ordersCount: 0,
        totalSpent: 0
      };
      const updatedCustomers = [...customers, newCust];
      setCustomers(updatedCustomers);
      saveStoredCustomers(updatedCustomers);
    }

    setCurrentUser(userObj);
    saveStoredCurrentUser(userObj);
    return userObj;
  };

  const logoutUser = () => {
    setCurrentUser(null);
    saveStoredCurrentUser(null);
  };

  // --- ORDER CREATION ---
  const createOrder = (shippingDetails, paymentMethod) => {
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      customerName: currentUser ? currentUser.name : shippingDetails.name,
      customerEmail: currentUser ? currentUser.email : shippingDetails.email,
      phone: currentUser ? currentUser.phone : shippingDetails.phone,
      date: new Date().toISOString().split('T')[0],
      status: "Processing",
      trackingNo: `TRK-AURA-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      total: getCartTotal(),
      shippingAddress: `${shippingDetails.address}, ${shippingDetails.city}, ${shippingDetails.state} - ${shippingDetails.zipcode}`,
      paymentMethod: paymentMethod,
    };

    // Save order
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    saveStoredOrders(updatedOrders);

    // Update customer spending metrics
    const buyerEmail = currentUser ? currentUser.email : shippingDetails.email;
    const updatedCustomers = customers.map(cust => {
      if (cust.email.toLowerCase() === buyerEmail.toLowerCase()) {
        return {
          ...cust,
          ordersCount: cust.ordersCount + 1,
          totalSpent: cust.totalSpent + newOrder.total
        };
      }
      return cust;
    });

    // If customer doesn't exist in our metrics, create them
    const customerExists = customers.some(cust => cust.email.toLowerCase() === buyerEmail.toLowerCase());
    if (!customerExists) {
      updatedCustomers.push({
        id: `cust-${Date.now()}`,
        name: newOrder.customerName,
        email: newOrder.customerEmail,
        phone: newOrder.phone,
        ordersCount: 1,
        totalSpent: newOrder.total
      });
    }

    setCustomers(updatedCustomers);
    saveStoredCustomers(updatedCustomers);

    // Clear cart
    clearCart();
    return orderId;
  };

  // --- REVIEW SYSTEM ---
  const addProductReview = (productId, reviewText, ratingCount, userName) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      user: userName || (currentUser ? currentUser.name : "Anonymous Buyer"),
      rating: Number(ratingCount),
      comment: reviewText,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedProducts = products.map(prod => {
      if (prod.id === productId) {
        const newReviews = [newReview, ...prod.reviews];
        // Re-calculate average rating
        const totalRating = newReviews.reduce((sum, r) => sum + r.rating, 0);
        const avgRating = Number((totalRating / newReviews.length).toFixed(1));
        return {
          ...prod,
          reviews: newReviews,
          rating: avgRating
        };
      }
      return prod;
    });

    setProducts(updatedProducts);
    saveStoredProducts(updatedProducts);
  };

  // --- ADMIN OPERATIONS ---
  const adminAddProduct = (newProduct) => {
    const id = `prod-${Date.now()}`;
    const productToAdd = {
      id,
      reviews: [],
      rating: 5.0,
      featured: false,
      inStock: true,
      gallery: [newProduct.image],
      ...newProduct,
      price: Number(newProduct.price)
    };

    const updatedProducts = [productToAdd, ...products];
    setProducts(updatedProducts);
    saveStoredProducts(updatedProducts);
    return id;
  };

  const adminEditProduct = (editedProduct) => {
    const updatedProducts = products.map(prod => 
      prod.id === editedProduct.id ? { ...prod, ...editedProduct, price: Number(editedProduct.price) } : prod
    );
    setProducts(updatedProducts);
    saveStoredProducts(updatedProducts);
  };

  const adminDeleteProduct = (productId) => {
    const updatedProducts = products.filter(prod => prod.id !== productId);
    setProducts(updatedProducts);
    saveStoredProducts(updatedProducts);
  };

  const adminUpdateOrderStatus = (orderId, newStatus, newTrackingNo = "") => {
    const updatedOrders = orders.map(ord => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: newStatus,
          trackingNo: newTrackingNo || ord.trackingNo
        };
      }
      return ord;
    });
    setOrders(updatedOrders);
    saveStoredOrders(updatedOrders);
  };

  return (
    <StoreContext.Provider value={{
      products,
      orders,
      customers,
      currentUser,
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      getCartTotal,
      toggleWishlist,
      loginUser,
      demoLogin,
      registerUser,
      logoutUser,
      createOrder,
      addProductReview,
      adminAddProduct,
      adminEditProduct,
      adminDeleteProduct,
      adminUpdateOrderStatus
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
