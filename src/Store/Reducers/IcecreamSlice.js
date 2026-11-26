import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    icecream: 0
}

const iceCreamSlice = createSlice({
    name: "iceCreamSL",
    initialState,
    reducers: {
        buyIcream: (state, action) => {

            state.icecream = state.icecream - action.payload

        },
        stockIcecream: (state, action) => {

            state.icecream = state.icecream + action.payload

        }
    }
})

export const { buyIcream, stockIcecream } = iceCreamSlice.actions;
export default iceCreamSlice.reducer;