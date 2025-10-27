import { combineReducers, configureStore } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistReducer, persistStore } from "redux-persist";
import dataReducer from "./dataSlice";

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['data'],
};

const reducer = combineReducers({
  data: dataReducer,
})

const persistedReducer = persistReducer(persistConfig, reducer) 

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {}, //thunk will be likely prevent api calls
      serializableCheck: false,
    }),
})

export const persister = persistStore(store);