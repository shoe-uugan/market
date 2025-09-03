
"use client";

import React, { useEffect, useState } from "react";
import { CardProduct } from "@/components/Cards";
import { Header } from "@/components/Headers";
import { SearchInput } from "@/components/SearchSearch";
// import ProductDetailPage from "./products/[id]/page";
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
            {/* <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem> */}
            <PaginationItem>
              <PaginationLink href="">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="/products" /> 
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </main>
      
    </div>
  );
}


