import React from 'react';
import {useState} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  //1- create a variable to contain the data
  const calculateTotalAmount = () => {
    //create a variable that can handle changes in the costs : so you have to use let
    let totalAmount = 0;
    //forEach enables to traverse an array without creating a new one
    cart.forEach(item => {
      //Need to calculate : the totalCost (float number) = item cost * item quantity
      const totalCost = parseFloat(item.cost.substring(1));
       totalAmount += totalCost * item.quantity;
    });
    //don't forget to return the totalAmount, otherwise you won't see anything into your cart !
    return totalAmount.toFixed(2);
  };

  //Const handleContinueShopping and handleCheckout : create a window.alert() for displaying infos ?
  //Window.alert() did not work in this case => but it's possible to use modal window for handleCheckout
  const handleContinueShopping = (e) => {
    //Need : when you click on "Continue shopping", you're redirected to the plant page...
    // But only "if" you click on the button !
    if(onContinueShopping){
      onContinueShopping(e);
    }
  
   
  };

  const [showModalA, setShowModalA] = useState(false);
  const handleCheckout = (e) => {
      setShowModalA(true);
  };
  //with what I coded in the ProductList.jsx file, the Cart "know" what plants are added to the cart,
  //so I don't need to declare once more what are the items : the Cart already "knew"
  //So, what is needed here is an arithmetic formula including item (where item is already = plant)
  const handleIncrement = (item) => {
   dispatch(updateQuantity({name: item.name, quantity: item.quantity +1}))//;
  };

  const handleDecrement = (item) => {
   // Decrement : if the item quantity is superior to 1,
      if (item.quantity > 1) {
        //dispatch the updated quantity props -1
      dispatch(updateQuantity({name: item.name, quantity: item.quantity -1}));
      //else, if item quantity is < 1 : remove the item from the cart
    } else {dispatch(removeItem(item.name))};
    //don't forget to return the updated item quantity !
   return (item.quantity);
  };

  const handleRemove = (item) => {
    //just have to dispatch the removeItem action, defined in the cartSlice.jsx
    dispatch(removeItem(item.name));
  };

  // Calculate total cost based on quantity for an item
  // I need an arithmetic formula
  const calculateTotalCost = (item) => {
    const totalCost = parseFloat(item.cost.substring(1));//parseFloat... is the expression used to extract a numeric value from a string => 
    // useful to change a price in a string in the numeric value of the price !!
    return (totalCost * item.quantity).toFixed(2);
  };

  

  return (
    <div className="cart-container">
      <h2 style={{ color: 'black' }}>Total Cart Amount: ${calculateTotalAmount()}</h2>
      <div>
        {cart.map(item => (
          <div className="cart-item" key={item.name}>
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <div className="cart-item-name">{item.name}</div>
              <div className="cart-item-cost">{item.cost}</div>
              <div className="cart-item-quantity">
                <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                <span className="cart-item-quantity-value">{item.quantity}</span>
                <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
              </div>
              <div className="cart-item-total">Total: ${calculateTotalCost(item)}</div>
              <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px', color: 'black' }} className='total_cart_amount'></div>
      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={(e) => handleContinueShopping(e)}>Continue Shopping</button>
        
        <br />
        <button className="get-started-button1" onClick={(e) => handleCheckout(e)}>Checkout</button>
        {showModalA && (<div className="modalCheckout" style={{backgroundColor: "white", alignItems:"center", position:"center", textAlign:"center"}}>
          <p style={{fontFamily: "arial", fontSize: "25px", padding: "30px", margin: "30px"}}>See you soon !!!</p>
        <a href="/" style={{backgroundColor:"green", color:"white", padding: "15px", margin: "10px", textDecoration: "none", borderRadius:"15px"}}>Ok</a></div>)}
      </div>
    </div>
  );
};

export default CartItem;


