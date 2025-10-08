"use client";

import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { addProduct, getCategories } from "../server-action";

interface FormDataType {
  name: string;
  price: string;
  description: string;
  rating: string;
  categoryId: string;
}

interface CategoryType {
  id: number;
  name: string;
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
  const [categories, setCategories] = useState<CategoryType[]>([]);

  // fetch categories from server
  useEffect(() => {
    const fetchCategories = async () => {
      const data = await getCategories();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  // handle input change
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle file change
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setImage(e.target.files[0]);
  };

  // convert file to base64
  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(",")[1]; // remove prefix
        resolve(base64);
      };
      reader.onerror = (err) => reject(err);
    });

  // handle submit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) return alert("Please select an image");

    try {
      const base64 = await fileToBase64(image);

      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => formDataToSend.append(key, value));
      formDataToSend.append("imageBase64", base64); // send base64 instead of File

      const product = await addProduct(formDataToSend);
      alert(`Product "${product.name}" added successfully!`);

      // reset form
      setFormData({ name: "", price: "", description: "", rating: "", categoryId: "" });
      setImage(null);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to add product");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white shadow-md rounded-lg p-6 md:p-8 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold text-black mb-4 text-center">Add New Product</h2>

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
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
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
