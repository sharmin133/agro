"use client";

import { useState, ChangeEvent, FormEvent } from "react";

interface FormDataType {
  name: string;
  price: string;
  description: string;
  rating: string;
  categoryId: string;
}

export default function AddProductPage() {
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    price: "",
    description: "",
    rating: "",
    categoryId: "",
  });

  const [image, setImage] = useState<File | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setImage(e.target.files[0]);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) return alert("Please select an image");

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    data.append("image", image);

    try {
      const res = await fetch("/products", { method: "POST", body: data });
      const result = await res.json();

      if (result.success) alert("Product added successfully");
      else alert(result.error);
    } catch (err) {
      alert("Failed to add product");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white shadow-md rounded-lg p-6 md:p-8 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold text-black mb-4 text-center">
          Add New Product
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating (1-5)"
          value={formData.rating}
          onChange={handleChange}
          min={1}
          max={5}
          required
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <select
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">Select Category</option>
          <option value="1">Organic Food</option>
          <option value="2">Fresh Vegetables</option>
          <option value="3">Harvest</option>
        </select>

        <input
          type="file"
          name="image"
          onChange={handleFileChange}
          required
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-md transition-colors"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
