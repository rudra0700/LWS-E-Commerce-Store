import { useState } from "react";
import AnnoucementBar from "./components/AnnoucementBar";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import NewLetter from "./components/NewLetter";
import ProductContainer from "./components/ProductContainer";
import { ProductContext } from "./context";
import { getAllProducts } from "./data/products";

function App() {
  const [products, setProducts] = useState(getAllProducts());
  const [carts, setCarts] = useState([]);
  console.log(carts);
  return (
    <>
      <ProductContext provider value={{products, setProducts, carts, setCarts}}>
        <AnnoucementBar />
        <Navbar />
        <ProductContainer />
        <NewLetter></NewLetter>
        <Footer></Footer>
      </ProductContext>
    </>
  );
}

export default App;
