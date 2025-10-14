"use client";

import { useSession } from "next-auth/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

interface DashboardContentProps {
  totalUsers: number;
  totalProducts: number;
}

export default function DashboardContent({ totalUsers, totalProducts }: DashboardContentProps) {
  const { data: session, status } = useSession();

  const userData = [{ name: "Users", value: totalUsers }];
  const productData = [{ name: "Products", value: totalProducts }];

  if (status === "loading") return <p className="text-center mt-20">Loading data...</p>;
  if (!session) return <p className="text-red-500 mt-20 text-center">You are not signed in</p>;

  return (
 

        <div className="px-4 md:px-12 bg-green-50 min-h-screen  py-12 transition-colors duration-300">
      <h1 className="md:text-5xl text-3xl text-center font-bold mb-12 text-green-800">
        Welcome to Dashboard
      </h1>

      <div className="mb-16 text-center">
        <p className="text-3xl font-bold text-green-900">{session.user?.name}</p>
        <p className="text-2xl font-semibold text-green-800">{session.user?.email}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 justify-center items-start">
        {/* Total Users */}
        <div className="bg-white rounded-xl shadow-lg p-6 w-full md:w-1/2">
          <h2 className="text-2xl font-bold mb-4 text-green-900">Total Users</h2>
          <p className="text-green-700 mb-4 font-medium">Users</p>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={userData}
                margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                barCategoryGap="20%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#065f46" />
                <YAxis stroke="#065f46" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#065f46",
                    color: "white",
                    borderRadius: "0.5rem",
                    border: "none",
                  }}
                />
                <Bar dataKey="value" fill="#059669" barSize={100} radius={[8, 8, 0, 0]}>
                  <LabelList
                    dataKey="value"
                    position="top"
                    fill="#065f46"
                    fontSize={18}
                    fontWeight="bold"
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Total Products */}
        <div className="bg-white rounded-xl shadow-lg p-6 w-full md:w-1/2">
          <h2 className="text-2xl font-bold mb-4 text-purple-800">Total Products</h2>
          <p className="text-purple-600 mb-4 font-medium">Quantity</p>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={productData}
                margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                barCategoryGap="20%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#4b0082" />
                <YAxis stroke="#4b0082" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#4b0082",
                    color: "white",
                    borderRadius: "0.5rem",
                    border: "none",
                  }}
                />
                <Bar dataKey="value" fill="#a855f7" barSize={100} radius={[8, 8, 0, 0]}>
                  <LabelList
                    dataKey="value"
                    position="top"
                    fill="#4b0082"
                    fontSize={18}
                    fontWeight="bold"
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
   
  );
}
