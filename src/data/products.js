export const products = [
  {
    id: crypto.randomUUID(),
    cover: "image 1.png",
    title: "Gradient Graphical T Shirt",
    rating: 4,
    price: 145,
    piecesLeft: 10,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 10-1.png",
    title: "Polo with Tipping Details",
    rating: 5,
    price: 200,
    piecesLeft: 7,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 10-2.png",
    title: "Black Striped T-shirt",
    rating: 3,
    price: 189,
    piecesLeft: 4,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 7-1.png",
    title: "Skinny Fit Jeans",
    rating: 4,
    price: 300,
    piecesLeft: 9,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 8-2.png",
    title: "Checkered Shirt",
    rating: 5,
    price: 240,
    piecesLeft: 3,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 8.png",
    title: "Sleeve Striped T-shirt",
    rating: 2,
    price: 210,
    piecesLeft: 6,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 9-1.png",
    title: "Vertical Striped Shirt",
    rating: 5,
    price: 400,
    piecesLeft: 3,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 9-2.png",
    title: "Courage Graphic T-shir",
    rating: 5,
    price: 185,
    piecesLeft: 4,
  },
  {
    id: crypto.randomUUID(),
    cover: "image 9.png",
    title: "Loose Fit Bermuda Shorts",
    rating: 5,
    price: 270,
    piecesLeft: 6,
  },
];

function getAllProducts() {
  return products;
}

export { getAllProducts };
