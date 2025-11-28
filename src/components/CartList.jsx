import Cart from "./Cart";
import OrderSummary from "./OrderSummary";

const CartList = () => {
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h2 class="text-2xl font-bold mb-6">YOUR CART</h2>
      <Cart></Cart>
      <Cart></Cart>
      <Cart></Cart>
      <OrderSummary></OrderSummary>
    </div>
  );
};

export default CartList;
