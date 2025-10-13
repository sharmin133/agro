"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react"; 
import { getProducts } from "@/app/actions/getProductActions";
import { TbCoinTaka } from "react-icons/tb";
import { PiCurrencyInrDuotone } from "react-icons/pi";
import { useCurrency } from "@/app/context/CurrencyContext"; // Use context
import { FaDollarSign } from "react-icons/fa";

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

  const { currency } = useCurrency(); // <-- Use currency context

  // Conversion rates
  const conversionRates: Record<string, number> = {
    BDT: 1,
    USD: 0.0082, 
    INR: 0.73,   
  };

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
      setFilteredProducts(data);
    };
    fetchProducts();
  }, []);

  const categories = [...new Set(products.map((p) => p.category.name))];

  // Filter & sort products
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

  // Currency symbol
  const getCurrencySymbol = () => {
    if (currency === "BDT") return <TbCoinTaka />;
    if (currency === "USD") return <FaDollarSign/>;
    if (currency === "INR") return <PiCurrencyInrDuotone />;
    return "";
  };

  return (
    <section className="w-full min-h-screen bg-gray-50 py-12">
      <div className="mx-6 md:mx-24 px-6">
        <h1 className="text-3xl md:text-5xl font-bold text-green-700 mb-8 text-center">
          Fresh From Us
        </h1>

        {/* Top Filter Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 rounded-md border border-green-500 bg-white text-black w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />

          {/* Sort */}
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="px-4 py-2 rounded-md border border-green-500 bg-white text-black w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="">Sort By</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>

          {/* Price Range */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-md w-full border border-green-500 md:w-1/3">
            <p>Price</p>
            <span className="text-green-700 font-medium flex items-center gap-1">
              {getCurrencySymbol()} 0
            </span>
            <input
              type="range"
              min={0}
              max={1000}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, Number(e.target.value)])}
              className="w-full accent-green-600"
            />
            <span className="text-green-700 font-medium flex items-center gap-1">
              {getCurrencySymbol()} {(priceRange[1] * conversionRates[currency]).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          <button
            onClick={() => setCategoryFilter("")}
            className={`px-3 py-1 rounded-md border text-sm transition ${
              categoryFilter === "" ? "bg-green-700 text-white" : "bg-white text-green-700 hover:bg-green-100"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-md border text-sm transition ${
                categoryFilter === cat ? "bg-green-700 text-white" : "bg-white text-green-700 hover:bg-green-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {displayedProducts.length === 0 && (
            <p className="text-center col-span-full text-green-700 font-semibold">
              No products found.
            </p>
          )}
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col border border-gray-200 hover:shadow-xl transition"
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
                <h2 className="text-lg font-semibold text-green-800">{product.name}</h2>
                <p className="text-green-700 font-bold text-lg items-center gap-2 flex">
                  {getCurrencySymbol()} {(product.price * conversionRates[currency]).toFixed(2)}
                </p>

                <div className="flex items-center gap-1">
                  {Array.from({ length: product.rating }).map((_, i) => (
                    <Star key={i} className="text-yellow-400" fill="currentColor" />
                  ))}
                  {Array.from({ length: 5 - product.rating }).map((_, i) => (
                    <Star key={i + product.rating} className="text-gray-300" />
                  ))}
                </div>

                <Link
                  href={`/shop/${product.id}`}
                  className="mt-3 inline-block bg-green-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-green-700 hover:text-black transition text-center font-semibold"
                >
                  More Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {displayedProducts.length > 0 && (
          <div className="flex justify-center mt-10 gap-2">
            <button
              className="px-3 py-1 bg-green-700 text-white rounded-md disabled:bg-gray-400 hover:bg-black transition"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded-md transition ${
                  currentPage === i + 1 ? "bg-black text-white" : "bg-green-700 text-white hover:bg-black"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="px-3 py-1 bg-green-700 text-white rounded-md disabled:bg-gray-400 hover:bg-black transition"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
