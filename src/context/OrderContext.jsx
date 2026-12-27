import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

const STORAGE_KEY = 'prime_stack_cart_v1';

const INGREDIENT_NAMES = {
  bun: 'Brioche Bun Crown & Heel',
  patty: '100% Wagyu Patty',
  cheddar: 'Aged Cheddar (12 Months)',
  bacon: 'Smoked Applewood Bacon',
  mayo: 'Black Truffle Mayo',
  pickle: 'House Dill Pickle',
  lettuce: 'Crisp Green Lettuce',
  onion: 'Caramelised Onion'
};

const INGREDIENT_PRICES = {
  bun: 4,
  patty: 12,
  cheddar: 5,
  bacon: 6,
  mayo: 4,
  pickle: 3,
  lettuce: 2,
  onion: 3
};

const getInitialCart = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export function OrderProvider({ children }) {
  const [cart, setCart] = useState(getInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('order'); // 'order' or 'contact'
  const [confirmationOrder, setConfirmationOrder] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', subtext: '' });

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart:', e);
    }
  }, [cart]);

  // Show Toast notification
  const triggerToast = (message, subtext = '') => {
    setToast({ show: true, message, subtext });
    setTimeout(() => {
      setToast({ show: false, message: '', subtext: '' });
    }, 2800);
  };

  // Add standard menu item to cart
  const addToCart = (item) => {
    setCart((prev) => {
      // Parse price safely — supports both "$28" and "$28.50" formats
      const price = typeof item.price === 'number'
        ? item.price
        : parseFloat(String(item.price).replace(/[^\d.]/g, '')) || 0;

      const existingIdx = prev.findIndex((i) => i.id === item.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          qty: updated[existingIdx].qty + 1
        };
        return updated;
      }
      return [...prev, { ...item, price, qty: 1 }];
    });
    triggerToast('ADDED TO ORDER', item.name);
  };

  // Update item quantity
  const updateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, qty: newQty } : item))
    );
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  // Add custom burger from CRAFT section
  const orderCustomBurger = (activeIngredientIds) => {
    const selectedList = activeIngredientIds.map((id) => INGREDIENT_NAMES[id] || id);
    const calculatedPrice = activeIngredientIds.reduce(
      (sum, id) => sum + (INGREDIENT_PRICES[id] || 4),
      6
    );

    const customId = `custom-stack-${Date.now()}`;
    const customItem = {
      id: customId,
      name: 'CUSTOM STACK',
      price: calculatedPrice,
      qty: 1,
      image: '/images/07_hero_the-prime.webp.png?v=2',
      description: selectedList.join(' · '),
      isCustom: true,
      ingredientsList: selectedList
    };

    setCart((prev) => [...prev, customItem]);
    triggerToast('CUSTOM STACK RESERVED', `${activeIngredientIds.length} Ingredients`);
    setActiveTab('order');
    setIsCartOpen(true);
  };

  // Calculate Subtotal & Total Item Count
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // Place Order Action
  const placeOrder = () => {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `PRIME-${randomDigits}`;
    const placedOrder = {
      orderNumber,
      items: [...cart],
      subtotal,
      date: new Date().toLocaleDateString()
    };
    setConfirmationOrder(placedOrder);
    setCart([]);
    setIsCartOpen(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
  };

  const clearConfirmation = () => {
    setConfirmationOrder(null);
  };

  return (
    <OrderContext.Provider
      value={{
        cart,
        totalItemCount,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        isMenuOpen,
        setIsMenuOpen,
        isMobileNavOpen,
        setIsMobileNavOpen,
        activeTab,
        setActiveTab,
        confirmationOrder,
        toast,
        addToCart,
        updateQuantity,
        removeFromCart,
        orderCustomBurger,
        placeOrder,
        clearConfirmation
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
