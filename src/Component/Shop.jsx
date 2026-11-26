import React from 'react';
import { useDispatch ,useSelector} from 'react-redux';
import '../Component_CSS/Shop.css'
import {buyIcream,stockIcecream} from '../Store/Reducers/IcecreamSlice';
import {buyToffee,stockToffee} from '../Store/Reducers/ToffeSlice';



const Shop = () => {
    const icecreamCount=useSelector(state=>state.iceCreamRed.icecream);
    const toffeeCount=useSelector(state=>state.toffeeRed.toffee);
    const dispatch = useDispatch();

    const handleIcreamBuy = () => {
        const icecream=document.getElementById("iceCreamToStock").value;
        if(icecream){
            dispatch(stockIcecream(Number(icecream)));
        }
        else{
            alert('enter valid icecream quantity');
        }
    }
    const handleIcreamSell = () => {
        const icecream=document.getElementById("iceCreamToSell").value;
        if(icecream){
            dispatch(buyIcream(Number(icecream)));
        }
        else{
            alert('enter valid icecream quantity');
        }
    }
    const handleToffeeBuy = () => {
        const toffee=document.getElementById("toffeeToStock").value;
        if(toffee){
            dispatch(stockToffee(Number(toffee)));
        }
        else{
            alert('enter valid icecream quantity');
        }
    }
    const handleToffeeSell = () => {
        const toffee=document.getElementById("toffeeToSell").value;
        if(toffee){
            dispatch(buyToffee(Number(toffee)));

        }
        else{
            alert('enter valid icecream quantity');
        }

    }
 

    return (
        <div>
            <div>

                <h1>Ice Cream Shop</h1>
                <div>Number { icecreamCount}</div>
                <div className='btnSection'>
                    <textarea name="" id="iceCreamToStock" cols="50" rows="1" placeholder='no. of icecream to stock'></textarea>
                    <button className=' btn buttonBuy' onClick={handleIcreamBuy}>Buy</button>
                    <textarea name="" id="iceCreamToSell" cols="50" rows="1" placeholder='no. of icecream to sell'></textarea>
                    <button className='btn buttonSell' onClick={handleIcreamSell}>Sell</button>
                </div>
            </div>
            <div>

                <h1>Toffee Shop</h1>
                <div>Number { toffeeCount}</div>
                <div className='btnSection'>

                    <textarea name="" id="toffeeToStock" cols="50" rows="1" placeholder='no. of toffee to stock'></textarea>
                    <button className='btn buttonBuy' onClick={handleToffeeBuy}>Buy</button>
                    <textarea name="" id="toffeeToSell" cols="50" rows="1" placeholder='no. of toffee to sell'></textarea>
                    <button className='btn buttonSell' onClick={handleToffeeSell}>Sell</button>
                </div>
            </div>
            <hr />
           
        </div>
    )
}

export default Shop
