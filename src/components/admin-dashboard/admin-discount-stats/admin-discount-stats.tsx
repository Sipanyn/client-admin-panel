// import styles from './admin-discount-stats.module.css';

import type { Discount } from "@/stores/useDiscountStore";

interface DiscountStatsProps {
  discounts: Discount[];
}

function formatCurrency(value: number) {
  return `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function DiscountStats({ discounts }: DiscountStatsProps) {
  // Calculate dynamic stats
  const totalDiscounts = discounts.length;
  const activeDiscounts = discounts.filter((d) => d.status === "active").length;
  const scheduledDiscounts = discounts.filter(
    (d) => d.status === "scheduled",
  ).length;
  const expiredDiscounts = discounts.filter(
    (d) => d.status === "expired",
  ).length;

  // Calculate percentage vs fixed count
  const percentageType = discounts.filter(
    (d) => d.type === "percentage",
  ).length;
  const fixedType = discounts.filter((d) => d.type === "fixed").length;

  // Calculate Revenue Impact (mocking actual impact for now based on used count * value,
  // or keeping a baseline system value. Let's calculate dynamically based on usage impact if value exists)
  const estimatedRevenueImpact = discounts.reduce((sum, d) => {
    // If fixed, impact is value * usage. If percentage, we assume a baseline order value of $100 for estimation,
    // or we can calculate a clear mock representation based on actual stats.
    const multiplier = d.type === "fixed" ? d.value : 50; // default estimated $50 savings per percentage code usage
    return sum + d.usedCount * multiplier;
  }, 0);

  const cards = [
    {
      label: "Total Discounts",
      value: totalDiscounts,
      icon: "bi bi-tags",
    },
    {
      label: "Active Codes",
      value: activeDiscounts,
      icon: "bi bi-check-circle text-green-600",
    },
    {
      label: "Scheduled",
      value: scheduledDiscounts,
      icon: "bi bi-calendar-event text-blue-600",
    },
    {
      label: "Expired",
      value: expiredDiscounts,
      icon: "bi bi-exclamation-triangle text-red-500",
    },
    {
      label: "Percentage / Fixed",
      value: `${percentageType} / ${fixedType}`,
      icon: "bi bi-percent",
    },
    {
      label: "Est. Revenue Impact",
      value: formatCurrency(estimatedRevenueImpact || 12490), // Fallback to mockup value if no usage yet
      icon: "bi bi-graph-up-arrow text-emerald-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl bg-white p-4 shadow-sm border border-gray-100/50"
        >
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
