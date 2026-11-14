// src/pages/.../AdminOrders.tsx

import { useMemo, useState } from "react";

import type { SelectOption } from "@/base/custom-select/custom-select";
import FiltersBar, { type FilterField } from "@/base/filters-bar/filters-bar";

import useAllOrdersStore, {
  type Order,
  type OrderStatus,
  type PaymentStatus,
} from "@/stores/useAllOrdersStore";
import AdminOrdersStats from "@/components/admin-dashboard/admin-orders-stats/admin-orders-stats";
import AdminOrdersTable from "@/components/admin-dashboard/admin-orders-table/admin-orders-table";
import AdminOrdersHeader from "@/components/admin-dashboard/admin-orders-header/admin-orders-header";

type OrderStatusFilter = "all" | OrderStatus;
type PaymentStatusFilter = "all" | PaymentStatus;
type DateFilter =
  | "all"
  | "today"
  | "last_7_days"
  | "last_30_days"
  | "this_month";
type SortValue = "newest" | "oldest" | "highest_total" | "lowest_total";

function isInDateRange(dateString: string, filter: DateFilter) {
  if (filter === "all") return true;

  const now = new Date();
  const date = new Date(dateString);

  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );

  if (filter === "today") {
    return date >= startOfToday;
  }

  if (filter === "last_7_days") {
    const last7Days = new Date();
    last7Days.setDate(now.getDate() - 7);
    return date >= last7Days;
  }

  if (filter === "last_30_days") {
    const last30Days = new Date();
    last30Days.setDate(now.getDate() - 30);
    return date >= last30Days;
  }

  if (filter === "this_month") {
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }

  return true;
}

export default function AdminOrders() {
  // Destructure orders, delete action, and the set/update state action from your store
  const { orders, deleteOrder, setOrders } = useAllOrdersStore();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatusFilter>("all");
  const [paymentFilter, setPaymentFilter] =
    useState<PaymentStatusFilter>("all");
  const [dateFilter, setDateFilter] = useState<DateFilter>("all");
  const [sortBy, setSortBy] = useState<SortValue>("newest");

  // Handler for order deletion
  const handleOrderDelete = (id: string) => {
    deleteOrder(id);
  };

  // Handler for updating Order Status in the store
  const handleOrderStatusUpdate = (id: string, status: OrderStatus) => {
    // If your store has a built-in updateOrderStatus(id, status) action, call it here.
    // Otherwise, we update the array locally in the store state using setOrders:
    if (typeof setOrders === "function") {
      setOrders(
        orders.map((order) => (order.id === id ? { ...order, status } : order)),
      );
    }
  };

  // Handler for updating Shipping Status in the store
  const handleShippingStatusUpdate = (
    id: string,
    shippingStatus: Order["shippingStatus"],
  ) => {
    // Updates shippingStatus inside the store array
    if (typeof setOrders === "function") {
      setOrders(
        orders.map((order) =>
          order.id === id ? { ...order, shippingStatus } : order,
        ),
      );
    }
  };

  const statusOptions = useMemo<SelectOption<OrderStatusFilter>[]>(() => {
    return [
      { value: "all", label: "All statuses" },
      { value: "pending", label: "Pending" },
      { value: "confirmed", label: "Confirmed" },
      { value: "processing", label: "Processing" },
      { value: "shipped", label: "Shipped" },
      { value: "delivered", label: "Delivered" },
      { value: "cancelled", label: "Cancelled" },
      { value: "refunded", label: "Refunded" },
    ];
  }, []);

  const paymentOptions = useMemo<SelectOption<PaymentStatusFilter>[]>(() => {
    return [
      { value: "all", label: "All payments" },
      { value: "unpaid", label: "Unpaid" },
      { value: "paid", label: "Paid" },
      { value: "failed", label: "Failed" },
      { value: "refunded", label: "Refunded" },
    ];
  }, []);

  const dateOptions = useMemo<SelectOption<DateFilter>[]>(() => {
    return [
      { value: "all", label: "All time" },
      { value: "today", label: "Today" },
      { value: "last_7_days", label: "Last 7 days" },
      { value: "last_30_days", label: "Last 30 days" },
      { value: "this_month", label: "This month" },
    ];
  }, []);

  const sortOptions = useMemo<SelectOption<SortValue>[]>(() => {
    return [
      { value: "newest", label: "Newest first" },
      { value: "oldest", label: "Oldest first" },
      { value: "highest_total", label: "Highest total" },
      { value: "lowest_total", label: "Lowest total" },
    ];
  }, []);

  const filters = useMemo<FilterField[]>(
    () => [
      {
        key: "status",
        label: "Order Status",
        value: statusFilter,
        options: statusOptions,
        onChange: (value) => setStatusFilter(value as OrderStatusFilter),
        placeholder: "All statuses",
        className: "sm:min-w-44",
      },
      {
        key: "payment",
        label: "Payment Status",
        value: paymentFilter,
        options: paymentOptions,
        onChange: (value) => setPaymentFilter(value as PaymentStatusFilter),
        placeholder: "All payments",
        className: "sm:min-w-44",
      },
      {
        key: "date",
        label: "Date",
        value: dateFilter,
        options: dateOptions,
        onChange: (value) => setDateFilter(value as DateFilter),
        placeholder: "All time",
        className: "sm:min-w-40",
      },
      {
        key: "sort",
        label: "Sort By",
        value: sortBy,
        options: sortOptions,
        onChange: (value) => setSortBy(value as SortValue),
        placeholder: "Newest first",
        className: "sm:min-w-44",
      },
    ],
    [
      statusFilter,
      paymentFilter,
      dateFilter,
      sortBy,
      statusOptions,
      paymentOptions,
      dateOptions,
      sortOptions,
    ],
  );

  const filteredOrders = useMemo(() => {
    const normalizedQuery = search.trim().toLowerCase();

    let result = orders.filter((order) => {
      const matchesSearch =
        !normalizedQuery ||
        order.orderNumber.toLowerCase().includes(normalizedQuery) ||
        order.customer.name.toLowerCase().includes(normalizedQuery) ||
        order.customer.phone.toLowerCase().includes(normalizedQuery) ||
        order.customer.email?.toLowerCase().includes(normalizedQuery) ||
        order.items.some(
          (item) =>
            item.productName.toLowerCase().includes(normalizedQuery) ||
            item.sku.toLowerCase().includes(normalizedQuery),
        );

      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;

      const matchesPayment =
        paymentFilter === "all" || order.paymentStatus === paymentFilter;

      const matchesDate = isInDateRange(order.createdAt, dateFilter);

      return matchesSearch && matchesStatus && matchesPayment && matchesDate;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "newest") {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }

      if (sortBy === "oldest") {
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      }

      if (sortBy === "highest_total") {
        return b.total - a.total;
      }

      if (sortBy === "lowest_total") {
        return a.total - b.total;
      }

      return 0;
    });

    return result;
  }, [orders, search, statusFilter, paymentFilter, dateFilter, sortBy]);

  return (
    <div className="space-y-6">
      <AdminOrdersHeader
        searchTerm={search}
        setSearchTerm={setSearch}
        onRefresh={() => window.location.reload()}
      />
      <AdminOrdersStats orders={filteredOrders} />
      <FiltersBar
        filters={filters}
        onClear={() => {
          setSearch("");
          setStatusFilter("all");
          setPaymentFilter("all");
          setDateFilter("all");
          setSortBy("newest");
        }}
      />

      <AdminOrdersTable
        orders={filteredOrders}
        onDelete={handleOrderDelete}
        onStatusChange={handleOrderStatusUpdate}
        onShippingStatusChange={handleShippingStatusUpdate}
      />
    </div>
  );
}
