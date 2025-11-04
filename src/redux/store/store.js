import { configureStore } from "@reduxjs/toolkit";
// Assuming theme slice is at '../features/theme/themeSlice' for clarity
import themeReducer from '../slice/themeSlice' 
// import counterReducer from '../../features/counter/counterSlice' 

// THE FIX: Use 'export const' instead of 'export default' 
// to satisfy 'import { store } from ...' in main.jsx
export const store = configureStore({
  reducer: {
    // counter: counterReducer,
    theme: themeReducer,
  },
});
