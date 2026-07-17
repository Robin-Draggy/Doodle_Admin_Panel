import { FiDollarSign, FiShoppingBag, FiUsers, FiPackage } from "react-icons/fi";
import { StatCard } from "src/components/ui/cards/StatCard";


const stats = [
  {
    title: "Revenue",
    value: "$128,450",
    change: 18.6,
    description: "Compared to last month",
    icon: FiDollarSign,
    color: "#6366F1",
    data: [18, 22, 20, 28, 30, 36, 40],
  },
  {
    title: "Orders",
    value: "2,864",
    change: 12.1,
    description: "Compared to last month",
    icon: FiShoppingBag,
    color: "#06B6D4",
    data: [10, 14, 16, 18, 21, 25, 28],
  },
  {
    title: "Customers",
    value: "8,942",
    change: 9.4,
    description: "Compared to last month",
    icon: FiUsers,
    color: "#10B981",
    data: [20, 19, 22, 24, 26, 29, 32],
  },
  {
    title: "Products",
    value: "412",
    change: -3.8,
    description: "Compared to last month",
    icon: FiPackage,
    color: "#F59E0B",
    data: [28, 30, 29, 27, 25, 23, 22],
  },
];

export function DashboardStats() {
  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          description={stat.description}
          icon={stat.icon}
          color={stat.color}
          data={stat.data}
        />
      ))}
    </section>
  );
}