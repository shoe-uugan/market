import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <Button>Click me</Button>
    </div>
  );
}

export const CardProduct = (props) => {
  const { product } = props;

  return (
    <button className="bg-white border-1 rounded p-4 cursor-pointer">
      <div className="flex justify-center w-fit pl-2 pr-2 bg-neutral-200 rounded-full ">{product.category}</div>
      <div className="h-5"></div>
      <img
        src={product.thumbnail}
        alt="Product"
        className="w-full h-40 object-cover rounded mb-4"
      />
      <h3 className="text-lg font-medium text-gray-800 line-clamp-1">
        {product.title}
      </h3>
      {/* <p className="text-gray-500 text-sm line-clamp-2">
        {product.description}
      </p> */}
      <p className="text-black-600 font-bold mt-2">{product.price}</p>
      {/* <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Add to Cart
            </button> */}
      {/* <Button>add to basket</Button> */}
    </button>
  );
};
