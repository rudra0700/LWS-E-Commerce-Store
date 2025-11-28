import AnnoucementBar from "./components/AnnoucementBar";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import NewLetter from "./components/NewLetter";
import ProductContainer from "./components/ProductContainer";

function App() {
  return (
    <>
      <AnnoucementBar />
      <Navbar />
      <ProductContainer />
      <NewLetter></NewLetter>
      <Footer></Footer>
    </>
  );
}

export default App;
