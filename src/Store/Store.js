import {configureStore} from '@reduxjs/toolkit'
import icecreamReducer from './Reducers/IcecreamSlice'
import toffeeReducer from './Reducers/ToffeSlice'
import userReducer from './Reducers/userInfoAPI'

const store=configureStore({
    reducer:{
        iceCreamRed:icecreamReducer,
        toffeeRed:toffeeReducer,
        userRed:userReducer
    },
    // middleware:(defaultMiddleware)=>defaultMiddleware.concat(logger)
})

export default store;

