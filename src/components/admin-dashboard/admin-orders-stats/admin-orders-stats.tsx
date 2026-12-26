import { useTranslation } from "react-i18next";
import type { Order } from "@/stores/useAllOrdersStore";

interface OrdersStatsProps {
  orders: Order[];
}

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

export default function AdminOrdersStats({ orders }: OrdersStatsProps) {
  const { t } = useTranslation("admin");
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;
  const cancelledOrders = orders.filter((o) => o.status === "cancelled").length;
  const paidOrders = orders.filter((o) => o.paymentStatus === "paid").length;
  const revenue = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, order) => sum + order.total, 0);

  const cards = [
    {
      label: t("orders.stats.total"),
      value: totalOrders,
      icon: "bi bi-bag-check",
    },
    {
      label: t("orders.stats.pending"),
      value: pendingOrders,
      icon: "bi bi-hourglass-split",
    },
    {
      label: t("orders.stats.paid"),
      value: paidOrders,
      icon: "bi bi-credit-card",
    },
    {
      label: t("orders.stats.delivered"),
      value: deliveredOrders,
      icon: "bi bi-truck",
    },
    {
      label: t("orders.stats.cancelled"),
      value: cancelledOrders,
      icon: "bi bi-x-circle",
    },
    {
      label: t("orders.stats.revenue"),
      value: formatCurrency(revenue),
      icon: "bi bi-cash-stack",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {cards.map((card) => (
        <div key={card.label} className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm text-gray-500">{card.label}</span>
            <i className={`${card.icon} text-lg text-wood`}></i>
          </div>

          <div className="text-2xl font-semibold text-gray-800">
            {card.value}
          </div>
        </div>
      ))}
    </div>
  );
}
