"use client";

import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { addProduct, getCategories } from "../server-action";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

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

interface InputField {
  name: keyof FormDataType;
  placeholder: string;
  type: string;
  min?: number;
  max?: number;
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

  const inputFields: InputField[] = [
    { name: "name", placeholder: "Product Name", type: "text" },
    { name: "price", placeholder: "Price", type: "number" },
    { name: "description", placeholder: "Description", type: "text" },
    { name: "rating", placeholder: "Rating (1-5)", type: "number", min: 1, max: 5 },
  ];

  useEffect(() => {
    const fetchCategories = async () => {
      const data = await getCategories();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setImage(e.target.files[0]);
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(",")[1]);
      reader.onerror = (err) => reject(err);
    });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) return toast.error("Please select an image");

    try {
      const base64 = await fileToBase64(image);

      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => formDataToSend.append(key, value));
      formDataToSend.append("imageBase64", base64);

      const product = await addProduct(formDataToSend);

      toast.success(`Product "${product.name}" added successfully!`);

      // reset form
      setFormData({ name: "", price: "", description: "", rating: "", categoryId: "" });
      setImage(null);
    } catch (err: unknown) {
  if (err instanceof Error) {
    toast.error(err.message);
  } else {
    toast.error("Failed to add product");
  }
}
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-green-100  flex items-center justify-center p-4 relative">
      <ToastContainer position="top-center" autoClose={3000} />
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white shadow-md rounded-lg p-6 md:p-8 flex flex-col gap-4"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-black mb-4 text-center">Add New Product</h2>

        {inputFields.map((field) => (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            placeholder={field.placeholder}
            value={formData[field.name]}
            onChange={handleChange}
            min={field.min}
            max={field.max}
            required
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        ))}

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
