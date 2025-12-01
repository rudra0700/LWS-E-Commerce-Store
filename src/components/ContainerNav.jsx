import { useContext } from "react";
import { ProductContext } from "../context";

const ContainerNav = () => {
  const { products, setProducts } = useContext(ProductContext);

  const handleSort = (e) => {
    const value = e.target.value;
    let sorted = [...products];
    if (value === "lowtohigh") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (value === "hightolow") {
      sorted.sort((a, b) => b.price - a.price);
    }
    setProducts(sorted);
  };
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold">Your Products</h2>
      <div className="flex items-center space-x-2">
        <span className="text-sm">Sort by:</span>
        <select
          onChange={handleSort}
          className="border rounded-md px-2 py-1 text-sm"
        >
          <option>Most Popular</option>
          <option value={"newest"}>Newest</option>
          <option value={"lowtohigh"}>Price: Low to High</option>
          <option value={"hightolow"}>Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default ContainerNav;
