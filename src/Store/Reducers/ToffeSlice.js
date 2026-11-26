import {createSlice} from'@reduxjs/toolkit'
import {buyIcream} from './IcecreamSlice'


const initialState={
    toffee:0,
}

const toffeeSlice=createSlice({
    name:"toffeeSL",
    initialState,
    reducers:{
        buyToffee:(state,action)=>{
          
                state.toffee=state.toffee-action.payload
      
        },
        stockToffee:(state,action)=>{
           
                state.toffee=state.toffee+action.payload
            
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(buyIcream,(state,action)=>{
            state.toffee--;
        })
    }
})

export const {buyToffee,stockToffee}=toffeeSlice.actions;
export default toffeeSlice.reducer;