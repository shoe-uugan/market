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
    <button className="bg-white border-1 rounded p-4 cursor-pointer hover:bg-neutral-100">
      <a
        href={`/products/${product.id}`}
        key={product.id}
      >
        <div className="flex justify-center w-fit pl-2 pr-2 bg-neutral-200 rounded-full ">
          {product.category}
        </div>
        <div className="h-5"></div>

        <img
          src={product.thumbnail}
          alt="Product"
          className="w-full h-40 object-cover rounded mb-4"
        />
        <h3 className="text-lg font-medium text-gray-800 line-clamp-1">
          {product.title}
        </h3>
        <p className="text-black-600 font-bold mt-2">{product.price}</p>
    
      </a>
    </button>
  );
};
