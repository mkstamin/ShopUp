"use client";

import {
  configureStore,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

// Types
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// Cart Slice
interface CartState {
  items: CartItem[];
}

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  } as CartState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.product.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload
      );
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: number; quantity: number }>
    ) => {
      const item = state.items.find(
        (item) => item.product.id === action.payload.productId
      );
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

// Theme Slice
interface ThemeState {
  isDark: boolean;
}

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    isDark: false,
  } as ThemeState,
  reducers: {
    toggleTheme: (state) => {
      state.isDark = !state.isDark;
    },
    setTheme: (state, action: PayloadAction<boolean>) => {
      state.isDark = action.payload;
    },
  },
});

const cartPersistConfig = {
  key: "cart",
  storage,
  whitelist: ["items"],
};

const themePersistConfig = {
  key: "theme",
  storage,
  whitelist: ["isDark"],
};

const persistedCartReducer = persistReducer(
  cartPersistConfig,
  cartSlice.reducer
);
const persistedThemeReducer = persistReducer(
  themePersistConfig,
  themeSlice.reducer
);

// Configure Store
export const store = configureStore({
  reducer: {
    cart: persistedCartReducer,
    theme: persistedThemeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);

// Export actions
export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export const { toggleTheme, setTheme } = themeSlice.actions;

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
const useAppDispatch = () => useDispatch<AppDispatch>();
const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Custom hooks for cart
export function useCart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  return {
    items,
    addToCart: (product: Product) => dispatch(addToCart(product)),
    removeFromCart: (productId: number) => dispatch(removeFromCart(productId)),
    updateQuantity: (productId: number, quantity: number) =>
      dispatch(updateQuantity({ productId, quantity })),
    clearCart: () => dispatch(clearCart()),
    getTotalPrice: () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ),
    getTotalItems: () =>
      items.reduce((total, item) => total + item.quantity, 0),
  };
}

// Custom hooks for theme
export function useTheme() {
  const dispatch = useAppDispatch();
  const isDark = useAppSelector((state) => state.theme.isDark);

  return {
    isDark,
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (isDark: boolean) => dispatch(setTheme(isDark)),
  };
}
