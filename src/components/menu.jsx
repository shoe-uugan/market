import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <Button>Click me</Button>
    </div>
  );
}
export const Menu = (props) => {
  const { product } = props;

  return (
    <div className=" p-4 flex direction-row border-t-1 h-fit">
      <div className="w-[70vh] h-[600px] flex justify-center items-center flex-col gap-5">
        <h1 className="text-[28px] font-bold ">Discover Amazing Products</h1>
        <div className="w-100">
          Shop the latest trends and find the perfect items for your lifestyle.
          Quality products at competitiive pricees.
        </div>
        <div className="flex flex-row gap-5 ">
          <Button className={"w-30 text-[18px] cursor-pointer "}>Shop Now</Button>
          <Button className={"w-30 text-[18px] bg-white text-black border-1 hover:bg-neutral-200 cursor-pointer"}>
            Learn More
          </Button>
        </div>
      </div>

      <div className="w-[100vh] h-[600px] ">
        <div className="flex pb-5 pt-10 gap-5">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/049/669/595/small_2x/elegant-table-lamp-with-a-warm-yellow-shade-and-a-classic-design-perfect-for-adding-a-touch-of-sophistication-to-any-room-with-a-transparent-background-png.png"
            className="  bg-no-repeat bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
          <img
            src="https://png.pngtree.com/png-vector/20231130/ourmid/pngtree-a-beauty-plant-in-white-pot-on-background-png-image_10785997.png"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
          <img
            src="https://img.pikbest.com/png-images/20250201/elegant-black-boots-footwear-illustration-_11480574.png!sw800"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
        </div>
        <div className="flex pl-15 pb-5 gap-5">
          <img
            src="https://png.pngtree.com/png-clipart/20240527/original/pngtree-blue-perfume-bottle-transparent-background-png-image_15189178.png"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
          <img
            src="https://pngimg.com/d/lipstick_PNG76224.png"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
          <img
            src="https://png.pngtree.com/png-vector/20250517/ourmid/pngtree-smart-speaker-with-colorful-lights-and-woven-fabric-design-on-transparent-png-image_16311167.png"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
        </div>
        <div className="flex gap-5">
          <img
            src="https://png.pngtree.com/png-clipart/20250127/original/pngtree-black-camera-stand-png-image_19122688.png"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
          <img
            src="https://purepng.com/public/uploads/thumbnail//woman-frock-c6t.png"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/009/350/778/small_2x/baseball-bat-3d-element-png.png"
            className="  bg-no-repeat  bg-center bg-neutral-100 bg-cover h-44 w-44 rounded shadow "
          />
        </div>
      </div>
    </div>
  );
};
