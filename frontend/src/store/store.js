import { configureStore } from '@reduxjs/toolkit';
import parkingReducer from './parkingSlice';

export const store = configureStore({
  reducer: { parking: parkingReducer }
});
