import Cart from "./Cart";
import OrderSummary from "./OrderSummary";
import { useContext } from "react";
import { ProductContext } from "../context";

const CartList = () => {
   const {carts} = useContext(ProductContext)
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h2 className="text-2xl font-bold mb-6">YOUR CART</h2>
      {
        carts.length > 0 ? (carts.map((cart) => <Cart key={cart.id} cart={cart}></Cart>)) : (<p className="font-semibold text-xl border-b">Your Cart is empty</p>)
        
      }
      <OrderSummary></OrderSummary>
    </div>
  );
};

export default CartList;
