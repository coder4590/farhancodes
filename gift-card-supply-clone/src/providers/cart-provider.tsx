"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

import {
  giftCardProducts,
  formatCurrency,
  type GiftCardProduct,
  type GiftCardTier,
} from "@/data/products";

export interface CartItem {
  id: string;
  productId: GiftCardProduct["id"];
  tierId: GiftCardTier["id"];
  quantity: number;
  addedAt: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { productId: string; tierId: string; quantity?: number } }
  | { type: "REMOVE_ITEM"; payload: { itemId: string } }
  | { type: "SET_QUANTITY"; payload: { itemId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "SET_OPEN"; payload: boolean };

const initialState: CartState = {
  items: [],
  isOpen: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { productId, tierId, quantity = 1 } = action.payload;
      const existing = state.items.find(
        (item) => item.productId === productId && item.tierId === tierId
      );

      if (existing) {
        return {
          ...state,
          isOpen: true,
          items: state.items.map((item) =>
            item.id === existing.id
              ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
              : item
          ),
        };
      }

      const id = `${productId}-${tierId}`;

      return {
        ...state,
        isOpen: true,
        items: [
          ...state.items,
          {
            id,
            productId,
            tierId,
            quantity: Math.max(1, Math.min(quantity, 99)),
            addedAt: Date.now(),
          },
        ],
      };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.itemId),
      };
    case "SET_QUANTITY": {
      const { itemId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== itemId),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === itemId
            ? { ...item, quantity: Math.max(1, Math.min(quantity, 99)) }
            : item
        ),
      };
    }
    case "CLEAR_CART":
      return {
        ...state,
        items: [],
        isOpen: false,
      };
    case "SET_OPEN":
      return {
        ...state,
        isOpen: action.payload,
      };
    default:
      return state;
  }
}

function resolveProduct(productId: string) {
  return giftCardProducts.find((product) => product.id === productId);
}

function resolveTier(product: GiftCardProduct | undefined, tierId: string) {
  return product?.tiers.find((tier) => tier.id === tierId);
}

export interface CartItemDetailed extends CartItem {
  product?: GiftCardProduct;
  tier?: GiftCardTier;
  lineTotal: number;
  lineTotalLabel: string;
  unitPriceLabel: string;
}

interface CartSummary {
  subtotal: number;
  subtotalLabel: string;
  processingFee: number;
  processingFeeLabel: string;
  total: number;
  totalLabel: string;
  itemCount: number;
}

interface CartContextValue {
  items: CartItemDetailed[];
  summary: CartSummary;
  isOpen: boolean;
  addItem: (productId: string, tierId: string, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  setQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const items = useMemo<CartItemDetailed[]>(() => {
    return state.items.map((item) => {
      const product = resolveProduct(item.productId);
      const tier = resolveTier(product, item.tierId);
      const lineTotal = tier ? tier.price * item.quantity : 0;

      return {
        ...item,
        product,
        tier,
        lineTotal,
        lineTotalLabel: formatCurrency(lineTotal),
        unitPriceLabel: formatCurrency(tier?.price ?? 0),
      };
    });
  }, [state.items]);

  const summary = useMemo<CartSummary>(() => {
    const subtotal = items.reduce((acc, item) => acc + item.lineTotal, 0);
    const processingFee = subtotal > 0 ? Math.max(1.49, subtotal * 0.015) : 0;
    const total = subtotal + processingFee;

    return {
      subtotal,
      subtotalLabel: formatCurrency(subtotal),
      processingFee,
      processingFeeLabel: processingFee > 0 ? formatCurrency(processingFee) : "$0.00",
      total,
      totalLabel: formatCurrency(total),
      itemCount: items.reduce((acc, item) => acc + item.quantity, 0),
    };
  }, [items]);

  const addItem = useCallback(
    (productId: string, tierId: string, quantity = 1) => {
      dispatch({ type: "ADD_ITEM", payload: { productId, tierId, quantity } });
    },
    []
  );

  const removeItem = useCallback((itemId: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { itemId } });
  }, []);

  const setQuantity = useCallback((itemId: string, quantity: number) => {
    dispatch({ type: "SET_QUANTITY", payload: { itemId, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const openCart = useCallback(() => {
    dispatch({ type: "SET_OPEN", payload: true });
  }, []);

  const closeCart = useCallback(() => {
    dispatch({ type: "SET_OPEN", payload: false });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      summary,
      isOpen: state.isOpen,
      addItem,
      removeItem,
      setQuantity,
      clearCart,
      openCart,
      closeCart,
    }),
    [items, summary, state.isOpen, addItem, removeItem, setQuantity, clearCart, openCart, closeCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

