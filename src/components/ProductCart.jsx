import Rating from "./Rating";


const ProductCart = () => {
    return (
      <div className="bg-gray-100 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] duration-300">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
              <img src="./assets/img/image 1.png" alt="Gradient Graphic T-shirt"
                className="h-full w-auto object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-medium">Gradient Graphic T-shirt </h3> 
              <div className="flex items-center justify-between">
                <div className="flex items-center my-1">
                  <div className="flex text-yellow-400">
                   <Rating></Rating>
                  </div>
                  <span className="text-xs text-gray-500 ml-1">4/5</span>
                </div>
                <span className="text-xs text-gray-700">(212 pcs left)</span>
              </div>
              <p className="font-bold">$145 </p> 
              <button className="w-full mt-2 bg-black py-1 text-gray-100 rounded flex items-center justify-center">Add To Cart</button>
            </div>
          </div>
    );
};

export default ProductCart;