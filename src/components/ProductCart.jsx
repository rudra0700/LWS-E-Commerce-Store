import { useContext, useState } from "react";
import { getImgUrl } from "../utility/imgUrl";
import Rating from "./Rating";
import { ProductContext } from "../context";

const ProductCart = ({ product }) => {
  const { carts, setCarts, products, setProducts } = useContext(ProductContext);
  const [isAddToCart, setIsAddToCart] = useState(false);

  const handleAddToCart = (product) => {
    if (product.piecesLeft <= 0) {
      return alert("Stock Out");
    }

    setCarts([...carts, { ...product, quantity: 1 }]);
    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, piecesLeft: p.piecesLeft - 1 } : p
      )
    );
    setIsAddToCart(true);
  };

  const handleRemoveFromCart = (product) => {
    const found = carts.find((p) => p.id === product.id);

    if (!found) {
      return alert("Product not found");
    }

    setCarts(carts.filter((cart) => cart.id !== product.id));

    setProducts(
      products.map((p) =>
        p.id === product.id
          ? { ...p, piecesLeft: p.piecesLeft + found.piecesLeft }
          : p
      )
    );

    setIsAddToCart(false);
  };
  return (
    <div className="bg-gray-100 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] duration-300">
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        <img
          src={getImgUrl(product.cover)}
          alt="Gradient Graphic T-shirt"
          className="h-full w-auto object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{product.title}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center my-1">
            <div className="flex text-yellow-400">
              <Rating value={product.rating}></Rating>
            </div>
            <span className="text-xs text-gray-500 ml-1">
              {product.rating}/5
            </span>
          </div>
          <span className="text-xs text-gray-700">
            ({product.piecesLeft} pcs left)
          </span>
        </div>
        <p className="font-bold">${product.price} </p>
        {isAddToCart ? (
          <button
            onClick={() => handleRemoveFromCart(product)}
            className="w-full mt-2 bg-black py-1 text-gray-100 rounded flex items-center justify-center"
          >
            Remove from cart
          </button>
        ) : (
          <button
            onClick={() => handleAddToCart(product)}
            className="w-full mt-2 bg-black py-1 text-gray-100 rounded flex items-center justify-center"
          >
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCart;
