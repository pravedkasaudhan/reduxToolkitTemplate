import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getUserData } from '../Store/Reducers/userInfoAPI';
import '../Component_CSS/Shop.css';


const User = () => {

    const dispatch = useDispatch();
    const userData = useSelector(state => state.userRed);

    const handleDataFromAPI = () => {
        dispatch(getUserData());
    }

    useEffect(() => {

        return () => {
        }
    }, [])
    return (
        <div>
            <div className='btnSection'>
                {/* <textarea name="" id="iceCreamToSellWithToffee" cols="30" rows="1" placeholder='no. of icecream to sell'></textarea>
                    <textarea name="" id="toffeeToSellWithICecream" cols="30" rows="1" placeholder='no. of toffee to sell'></textarea> */}
                <button className=' btn buttonSell' onClick={handleDataFromAPI}>Get info from API</button>
            </div>
            
                {userData.loading && <div>LOADING.......</div>}
                {!userData.loading && userData.error ? <div>Error :- {userData.error}</div> : null}
                {!userData.loading && userData.user ? (
                    <ul>
                        {console.log(userData.user)}
                        {(userData.user).map((userName) => {
                           return <li className='listName'>{userName}</li>
                        })}
                    </ul>
                ) : null}

            
        </div>
    )
}

export default User
