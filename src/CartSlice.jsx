import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    addItem: (state, action) => { 
      // Need : take the values of name, image and cost to display it inside the cart
      const {name, image, cost} = action.payload;
      //but : need to check first if the item is already inside the cart, otherwise it will appear twice
      //so : need to create a variable to check it
      const existingItem = state.items.find(item => item.name === name);
      //push the item objects inside the cart
     if(existingItem){
      //what if the item already exist in the cart ? You add 1 to its quantity
     existingItem.quantity +=1;}
      else{
        //else, you push it inside the cart
      state.items.push({name, image, cost, quantity: 1});//}
    }},



    removeItem: (state, action) => {
      //state.items : update the array
      //suppress the items that have a name = to the value action.payload
      //item =>  takes each items of the array and return false or true
      //item.name !== action.payload : if item.name different that action.payload : keep it. Otherwise: the item is removed
      state.items = state.items.filter(item => item.name !== action.payload);
    },


    updateQuantity: (state, action) => {
      const {name, quantity} = action.payload;
      //need a variable to contains the condition : updatedItem
      const updatedItem = state.items.find(item => item.name === name);
      if (updatedItem) {
        updatedItem.quantity = quantity;
      }

    }
    },
  },
);

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
