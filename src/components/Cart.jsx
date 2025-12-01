import { useContext, useState } from "react";
import { getImgUrl } from "../utility/imgUrl";
import { ProductContext } from "../context";

const Cart = ({ cart }) => {
  const { products, carts, setCarts, setProducts } = useContext(ProductContext);
  const [price, setPrice] = useState(cart.price);
  const [quantity, setQuantity] = useState(1);

  const handleIncrementPrice = () => {
    const mainProducts = products.find((product) => product.id === cart.id);

    if (mainProducts.piecesLeft <= 0) {
      return alert("Stock Out");
    }

    setQuantity((prev) => prev + 1);

    setPrice((prev) => prev + cart.price);

    setProducts((prev) =>
      prev.map((item) =>
        item.id === cart.id
          ? { ...item, piecesLeft: item.piecesLeft - 1 }
          : item
      )
    );

    setCarts((prev) =>
      prev.map((item) =>
        item.id === cart.id
          ? { ...item, piecesLeft: item.piecesLeft - 1 }
          : item
      )
    );
  };

  const handleDecrementPrice = () => {
    if (price === cart.price) {
      return;
    }

    setQuantity((prev) => prev - 1);

    setPrice((prev) => prev - cart.price);
    setProducts((prev) =>
      prev.map((item) =>
        item.id === cart.id
          ? { ...item, piecesLeft: item.piecesLeft + 1 }
          : item
      )
    );

    setCarts((prev) =>
      prev.map((item) =>
        item.id === cart.id
          ? { ...item, piecesLeft: item.piecesLeft + 1 }
          : item
      )
    );
  };

  const handleDeleteCart = () => {
    const found = carts.find((p) => p.id === cart.id);

    if (!found) {
      return alert("Product not found");
    }

    setCarts(carts.filter((cart) => cart.id !== cart.id));
  };

  return (
    <div className="flex items-start space-x-4 pb-4 border-b border-gray-200 mb-4">
      <div className="w-16 h-16 bg-gray-100 rounded shrink-0 flex items-center justify-center">
        <img
          src={getImgUrl(cart?.cover)}
          alt="Gradient Graphic T-shirt"
          className="h-full w-auto object-cover"
        />
      </div>
      <div className="grow">
        <div className="flex justify-between">
          <h3 className="font-medium">{cart?.title}</h3>
          <span onClick={handleDeleteCart} className="text-red-500 text-sm cursor-pointer">
            ×
          </span>
        </div>
        <p className="text-sm text-gray-500">Size: Large</p>
        <p className="text-sm text-gray-500">Color: White</p>
        <div className="flex justify-between items-center mt-2">
          <p className="font-bold">${price}</p>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleDecrementPrice}
              className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center"
            >
              −
            </button>
            <span className="text-sm">{quantity}</span>
            <button
              onClick={handleIncrementPrice}
              className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
