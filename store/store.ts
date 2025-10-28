import cartReducer from "@/features/cart/cartSlice";
import themeReducer from "@/features/theme/themeSlice";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "theme"],
};

// const cartPersistConfig = {
//   key: "cart",
//   storage,
//   whitelist: ["items"],
// };

// const themePersistConfig = {
//   key: "theme",
//   storage,
//   whitelist: ["isDark"],
// };

// const persistedCartReducer = persistReducer(
//   cartPersistConfig,
//   cartSliceReducer
// );
// const persistedThemeReducer = persistReducer(
//   themePersistConfig,
//   themeSliceReducer
// );

const combinedReducer = combineReducers({
  cart: cartReducer,
  theme: themeReducer,
});

const persistedReducer = persistReducer(persistConfig, combinedReducer);

// Configure Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
