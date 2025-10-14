

import DashboardContent from "../../components/DashboardContent";
import { getTotals } from "./actions/getTotals";

const { totalUsers, totalProducts } = await getTotals();

export default function DashboardHome() {
  return <DashboardContent totalUsers={totalUsers} totalProducts={totalProducts} />;
  
}