import { configureStore } from '@reduxjs/toolkit'
import { apiservice } from '../Services/api'

export const store = configureStore({
  reducer: {
    [apiservice.reducerPath]: apiservice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiservice.middleware),
})