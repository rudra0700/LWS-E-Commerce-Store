
import { useContext } from "react";
import ProductCart from "./ProductCart";
import { ProductContext } from "../context";

const ProductList = () => {
  const {products} = useContext(ProductContext)
  return (
    <div className="product-grid">
       {
         products.map((product) => (<ProductCart key={product.id} product={product} />))
       }
    </div>
  );
};

export default ProductList;
