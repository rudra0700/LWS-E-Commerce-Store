import CartList from "./CartList";
import ContainerNav from "./ContainerNav";
import ProductList from "./ProductList";

const ProductContainer = () => {
  return (
    <main className="container mx-auto px-4 md:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ContainerNav></ContainerNav>
          <ProductList></ProductList>
        </div>

        <div className="lg:col-span-1">
          <CartList></CartList>
        </div>
      </div>
    </main>
  );
};

export default ProductContainer;
