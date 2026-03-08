import type { Action, ThunkAction } from "@reduxjs/toolkit";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./features/authSlice";
import { usersApiSlice } from "./features/usersApiSlice";
import { postsApiSlice } from "./features/postsApiSlice";
import { commentsApiSlice } from "./features/commentsApiSlice";
import { albumsApiSlice } from "./features/albumsApiSlice";
import { todosApiSlice } from "./features/todosApiSlice";

const rootReducer = combineReducers({
  auth: authSlice.reducer,
  [usersApiSlice.reducerPath]: usersApiSlice.reducer,
  [postsApiSlice.reducerPath]: postsApiSlice.reducer,
  [commentsApiSlice.reducerPath]: commentsApiSlice.reducer,
  [albumsApiSlice.reducerPath]: albumsApiSlice.reducer,
  [todosApiSlice.reducerPath]: todosApiSlice.reducer,
});
// Infer the `RootState` type from the root reducer
export type RootState = ReturnType<typeof rootReducer>;

// `makeStore` encapsulates the store configuration to allow
// creating unique store instances, which is particularly important for
// server-side rendering (SSR) scenarios. In SSR, separate store instances
// are needed for each request to prevent cross-request state pollution.
export const makeStore = () => {
  return configureStore({
    reducer: rootReducer,
    // Adding the api middleware enables caching, invalidation, polling,
    // and other useful features of `rtk-query`.
    middleware: (getDefaultMiddleware) => {
      return getDefaultMiddleware().concat(
        usersApiSlice.middleware,
        postsApiSlice.middleware,
        commentsApiSlice.middleware,
        albumsApiSlice.middleware,
        todosApiSlice.middleware
      );
    },
  });
};

// Infer the return type of `makeStore`
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = AppStore["dispatch"];
export type AppThunk<ThunkReturnType = void> = ThunkAction<
  ThunkReturnType,
  RootState,
  unknown,
  Action
>;
