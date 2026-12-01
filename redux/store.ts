import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { baseApi } from '@/redux/api/baseApi';
import authReducer from '@/redux/features/authSlice';

// Combined once at module load. Redux's combineReducers calls Math.random() while
// validating reducers; doing it here keeps that out of render, which Cache
// Components rejects during prerender.
const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
});

// A factory, not a singleton: with the App Router each request on the server
// must get its own store so state is never shared between users.
export const makeStore = () => {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
  });
  setupListeners(store.dispatch); // enables refetchOnFocus / refetchOnReconnect
  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore['dispatch'];
