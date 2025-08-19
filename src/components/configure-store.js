
import { configureStore } from '@reduxjs/toolkit';
import  counterReducer  from './create-slice';

const store = configureStore({
    reducer: {
        counter: counterReducer,
    },
})
export default store;