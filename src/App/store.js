import { configureStore } from '@reduxjs/toolkit';
import inquiriesReducer from './featuers/Inquiries/inquiriesSlice';

export const store = configureStore({
  reducer: {
    inquiries: inquiriesReducer
  },
});
