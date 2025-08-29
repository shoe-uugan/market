// export default function Home() {
//   return (
//     <>
//       <div class="bg-teal-50 h-17 sticky top-0 shadow-md shadow-(blue-900) pl-10 pr-10 content-center flex justify-between">
//         <img
//           src="https://cdn-icons-png.flaticon.com/512/8983/8983569.png"
//           class="h-15 w-15"
//         />
//         <div class="pt-5 text-lg font-semibold capitalize">
//           home about contacts
//         </div>
//       </div>
//       <div class="bg-cyan-50 ></div>
//         </div>h-inherit flex flex-wrap gap-10 justify-evenly pt-10 pb-50">

//         <div class="h-60 w-110 bg-blue-50 rounded-md outline flex content-center pl-2 flex-row justify-around">
//           <div class="rounded-full bg-cyan-900 w-55 h-55"></div><div class="h-10 w-40 bg-cyan-300 rounded-xl mt-10"></div>
//         </div>
//         <div class="h-60 w-110 bg-blue-50 rounded-md outline content-center pl-2">
//           <div class="rounded-full bg-cyan-900 w-55 h-55"></div>
//         </div>
//         <div class="h-60 w-110 bg-blue-50 rounded-md outline content-center pl-2">
//           <div class="rounded-full bg-cyan-900 w-55 h-55"
//         <div class="h-60 w-110 bg-blue-50 rounded-md outline content-center pl-2">
//           <div class="rounded-full bg-cyan-900 w-55 h-55"></div>
//         </div>
//       </div>
//       </div>
//     </>
//   );

// }

"use client";

import React, { useEffect, useState } from "react";
import { CardProduct } from "@/components/Cards";
import { Header } from "@/components/Headers";
import { SearchInput } from "@/components/SearchSearch";
import { Menu } from "@/components/menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function App (){
  const [products, setProducts] = useState([]);
  let [SearchQuery, SetSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${SearchQuery}`
        );
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [SearchQuery]);
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}

      <Header SearchQuery={SearchQuery} SetSearchQuery={SetSearchQuery} />

      <Menu />
      {/* Product List */}

      <main className="p-6 max-w-6xl mx-auto">
        <div className="pt-5">
        <div className="text-[30px] font-[900] text-gray-800 mb-4">
          Featured products
        </div>
        <h3 className="pb-5">Check out our most popular items that customers love</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <CardProduct product={product} key={product.id} />
          ))}
        </div>

        {/* Pagination */}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </main>
    </div>
  );
}


