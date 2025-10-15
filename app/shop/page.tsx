"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { getProducts } from "@/app/actions/getProductActions";
import { TbCoinTaka } from "react-icons/tb";
import { FaDollarSign } from "react-icons/fa";
import { useCurrency } from "@/app/context/CurrencyContext";
import NavbarWrapper from "../components/NavbarWrapper";
import Footer from "../components/Footer";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  image: string;
  category: {
    name: string;
  };
}

const PRODUCTS_PER_PAGE = 12;

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { currency } = useCurrency();

  const conversionRates: Record<string, number> = {
    BDT: 1,
    USD: 0.0082,
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
      setFilteredProducts(data);
    };
    fetchProducts();
  }, []);

  const categories = [...new Set(products.map((p) => p.category.name))];

  useEffect(() => {
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        p.price >= priceRange[0] &&
        p.price <= priceRange[1] &&
        (categoryFilter ? p.category.name === categoryFilter : true)
    );

    if (sortOption === "lowToHigh") filtered.sort((a, b) => a.price - b.price);
    if (sortOption === "highToLow") filtered.sort((a, b) => b.price - a.price);

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [searchQuery, sortOption, priceRange, categoryFilter, products]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const displayedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const getCurrencySymbol = () => {
    if (currency === "BDT") return <TbCoinTaka />;
    if (currency === "USD") return <FaDollarSign />;
    return "";
  };

  return (
    <div>
      <NavbarWrapper></NavbarWrapper>
   <section className="flex justify-center bg-green-50">
     <div className="w-full max-w-[1920px]  min-h-screen bg-gray-50 py-12">
      <div className="mx-6  md:mx-24 px-6">
        <h1 className="text-3xl md:text-5xl font-bold text-green-700 mb-8 text-center">
          Fresh From Us
        </h1>


{/* === FILTER BAR (2x2 GRID LAYOUT, POLISHED) === */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-96 mb-8  mx-auto">

  {/* === Row 1: All Categories + Search === */}
  <div className="flex md:flex-nowrap items-center w-full h-11">
    {/* All Categories Dropdown (compact) */}
    <select
      value={categoryFilter}
      onChange={(e) => setCategoryFilter(e.target.value)}
      className="w-40 h-full px-2 py-2 rounded-l-md border border-green-500 bg-white text-black 
                 focus:outline-none focus:ring-2 focus:ring-green-600 border-r-0 text-sm"
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>

    {/* Search Box */}
    <div className="relative flex-1 min-w-[180px] h-full">
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full h-full px-4 pr-10 rounded-r-md border border-green-500 border-l 
                   bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-600 text-sm"
      />
      <button
        type="button"
        onClick={() => {
          
        }}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 hover:text-green-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
          />
        </svg>
      </button>
    </div>
  </div>

  {/* === Row 2: Sort By + Price Range === */}
  <div className="flex md:flex-nowrap items-center w-full h-11">
    {/* Sort Dropdown (compact like All Categories) */}
    <select
      value={sortOption}
      onChange={(e) => setSortOption(e.target.value)}
      className="w-40 h-full px-3 py-2 rounded-l-md border border-green-500 bg-white text-black 
                 focus:outline-none focus:ring-2 focus:ring-green-600 border-r-0 text-sm"
    >
      <option value="">Sort By</option>
      <option value="lowToHigh">Price: Low to High</option>
      <option value="highToLow">Price: High to Low</option>
    </select>

    {/* Price Range (fills rest of row) */}
    <div className="flex items-center gap-2 px-3 py-2 rounded-r-md border border-green-500 bg-white 
                    flex-1 min-w-[180px] border-l h-full">
      <p className="text-sm text-gray-700 whitespace-nowrap">Price:</p>
      <input
        type="range"
        min={0}
        max={1000}
        value={priceRange[1]}
        onChange={(e) => setPriceRange([0, Number(e.target.value)])}
        className="w-full accent-green-600"
      />
      <span className="text-green-700 font-medium flex items-center gap-1 text-sm whitespace-nowrap">
        {getCurrencySymbol()} {(priceRange[1] * conversionRates[currency]).toFixed(2)}
      </span>
    </div>
  </div>

</div>





        {/* === PRODUCT GRID (4 per row) === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {displayedProducts.length === 0 && (
            <p className="text-center col-span-full text-green-700 font-semibold">
              No products found.
            </p>
          )}

          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-xl overflow-hidden flex flex-col border border-gray-200 hover:shadow-lg transition"
            >
              <div className="relative w-full h-64">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>

              <div className="p-4 flex flex-col gap-2">
                <h2 className="text-lg font-semibold text-green-800">
                  {product.name}
                </h2>
                <p className="text-green-700 font-bold text-lg items-center gap-2 flex">
                  {getCurrencySymbol()}{" "}
                  {(product.price * conversionRates[currency]).toFixed(2)}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: product.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="text-yellow-400"
                      fill="currentColor"
                    />
                  ))}
                  {Array.from({ length: 5 - product.rating }).map((_, i) => (
                    <Star key={i + product.rating} className="text-gray-300" />
                  ))}
                </div>

                {/* Details Button */}
                <Link
                  href={`/shop/${product.id}`}
                  className="mt-3 inline-block bg-green-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-green-700   transition text-center font-semibold"
                >
                  More Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* === PAGINATION === */}
        {displayedProducts.length > 0 && (
          <div className="flex justify-center mt-10 gap-2 flex-wrap">
            <button
              className="px-3 py-1 bg-green-700 text-white rounded-md disabled:bg-gray-400 hover:bg-amber-500 transition"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded-md transition ${
                  currentPage === i + 1
                    ? "bg-amber-500 text-black"
                    : "bg-green-700 text-white hover:bg-emerald-600"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="px-3 py-1 bg-green-700 text-white rounded-md disabled:bg-gray-400 hover:bg-amber-500 transition"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
   </section>
   <Footer></Footer>
   </div>
  );
}
