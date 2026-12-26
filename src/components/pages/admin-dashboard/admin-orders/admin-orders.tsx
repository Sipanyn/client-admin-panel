import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import FiltersBar, { type FilterField } from "@/base/filters-bar/filters-bar";
import useAllOrdersStore, {
  type OrderStatus,
  type PaymentStatus,
} from "@/stores/useAllOrdersStore";
import AdminOrdersStats from "@/components/admin-dashboard/admin-orders-stats/admin-orders-stats";
import AdminOrdersTable from "@/components/admin-dashboard/admin-orders-table/admin-orders-table";
import AdminOrdersHeader from "@/components/admin-dashboard/admin-orders-header/admin-orders-header";

type StatusFilter = "all" | OrderStatus;
type PaymentFilter = "all" | PaymentStatus;
type DateFilter =
  | "all"
  | "today"
  | "last_7_days"
  | "last_30_days"
  | "this_month";
type SortValue = "newest" | "oldest" | "highest_total" | "lowest_total";

const STATUSES: StatusFilter[] = [
  "all",
  "pending",
  "confirmed",
  "in_production",
  "quality_check",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

const PAYMENTS: PaymentFilter[] = [
  "all",
  "unpaid",
  "paid",
  "failed",
  "refunded",
];
const DATES: DateFilter[] = [
  "all",
  "today",
  "last_7_days",
  "last_30_days",
  "this_month",
];
const SORTS: SortValue[] = [
  "newest",
  "oldest",
  "highest_total",
  "lowest_total",
];

function isInDateRange(dateString: string, filter: DateFilter) {
  if (filter === "all") return true;
  const now = new Date();
  const date = new Date(dateString);
  if (filter === "today") return date.toDateString() === now.toDateString();
  if (filter === "this_month")
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  const from = new Date();
  from.setDate(now.getDate() - (filter === "last_7_days" ? 7 : 30));
  return date >= from;
}

export default function AdminOrders() {
  const { t } = useTranslation("admin");
  const { orders, error, fetch } = useAllOrdersStore();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [payment, setPayment] = useState<PaymentFilter>("all");
  const [date, setDate] = useState<DateFilter>("all");
  const [sortBy, setSortBy] = useState<SortValue>("newest");

  useEffect(() => {
    void fetch();
  }, [fetch]);

  const options = (values: string[], group: string) =>
    values.map((value) => ({ value, label: t(`orders.${group}.${value}`) }));

  const filters: FilterField[] = [
    {
      key: "status",
      label: t("orders.filters.status"),
      value: status,
      options: options(STATUSES, "status"),
      onChange: (v) => setStatus(v as StatusFilter),
      className: "sm:min-w-44",
    },
    {
      key: "payment",
      label: t("orders.filters.payment"),
      value: payment,
      options: options(PAYMENTS, "paymentStatus"),
      onChange: (v) => setPayment(v as PaymentFilter),
      className: "sm:min-w-44",
    },
    {
      key: "date",
      label: t("orders.filters.date"),
      value: date,
      options: options(DATES, "dates"),
      onChange: (v) => setDate(v as DateFilter),
      className: "sm:min-w-40",
    },
    {
      key: "sort",
      label: t("orders.filters.sort"),
      value: sortBy,
      options: options(SORTS, "sorts"),
      onChange: (v) => setSortBy(v as SortValue),
      className: "sm:min-w-44",
    },
  ];

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    const time = (d: string) => new Date(d).getTime();

    return orders
      .filter(
        (o) =>
          (!q ||
            [o.orderNumber, o.customer.name, o.customer.phone, o.customer.email]
              .concat(o.items.map((i) => i.productName))
              .some((value) => value?.toLowerCase().includes(q))) &&
          (status === "all" || o.status === status) &&
          (payment === "all" || o.paymentStatus === payment) &&
          isInDateRange(o.createdAt, date),
      )
      .sort((a, b) => {
        if (sortBy === "oldest") return time(a.createdAt) - time(b.createdAt);
        if (sortBy === "highest_total") return b.total - a.total;
        if (sortBy === "lowest_total") return a.total - b.total;
        return time(b.createdAt) - time(a.createdAt);
      });
  }, [orders, search, status, payment, date, sortBy]);

  return (
    <div className="space-y-6">
      <AdminOrdersHeader
        searchTerm={search}
        setSearchTerm={setSearch}
        onRefresh={() => void fetch()}
      />
      <AdminOrdersStats orders={filteredOrders} />
      <FiltersBar
        filters={filters}
        onClear={() => {
          setSearch("");
          setStatus("all");
          setPayment("all");
          setDate("all");
          setSortBy("newest");
        }}
      />
      {error && (
        <p className="text-sm text-red-600">{t("orders.loadFailed")}</p>
      )}
      <AdminOrdersTable orders={filteredOrders} />
    </div>
  );
}
