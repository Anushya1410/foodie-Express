import { createContext, useContext, useReducer, ReactNode } from 'react';
import type { FoodItem } from '@shared/schema';

export interface CartItemWithDetails {
  id: string;
  foodItem: FoodItem;
  quantity: number;
}

interface CartState {
  items: CartItemWithDetails[];
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: FoodItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' };

interface CartContextType {
  state: CartState;
  addItem: (item: FoodItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const DELIVERY_FEE = 2.99;
const TAX_RATE = 0.08;

function calculateTotals(items: CartItemWithDetails[]): Omit<CartState, 'items'> {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.foodItem.price) * item.quantity), 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;

  return {
    totalItems,
    subtotal: parseFloat(subtotal.toFixed(2)),
    deliveryFee: DELIVERY_FEE,
    tax: parseFloat(tax.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
  };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.foodItem.id === action.payload.id);
      
      let newItems: CartItemWithDetails[];
      if (existingItem) {
        newItems = state.items.map(item =>
          item.foodItem.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...state.items, {
          id: action.payload.id,
          foodItem: action.payload,
          quantity: 1,
        }];
      }

      return {
        items: newItems,
        ...calculateTotals(newItems),
      };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      return {
        items: newItems,
        ...calculateTotals(newItems),
      };
    }

    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        const newItems = state.items.filter(item => item.id !== action.payload.id);
        return {
          items: newItems,
          ...calculateTotals(newItems),
        };
      }

      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

      return {
        items: newItems,
        ...calculateTotals(newItems),
      };
    }

    case 'CLEAR_CART': {
      return {
        items: [],
        totalItems: 0,
        subtotal: 0,
        deliveryFee: DELIVERY_FEE,
        tax: 0,
        total: DELIVERY_FEE,
      };
    }

    default:
      return state;
  }
}

const initialState: CartState = {
  items: [],
  totalItems: 0,
  subtotal: 0,
  deliveryFee: DELIVERY_FEE,
  tax: 0,
  total: DELIVERY_FEE,
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item: FoodItem) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
