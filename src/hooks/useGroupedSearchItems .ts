import { adminDashboardSearchItems } from "@/constants/adminDashboardSearchItems";

export const useGroupedSearchItems = (searchQuery: string) => {
  const filteredItems = adminDashboardSearchItems.filter((item) => {
    const query = searchQuery.toLowerCase();

    return (
      item.label.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  });

  const groupedItems = filteredItems.reduce<
    Record<string, typeof filteredItems>
  >((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }

    acc[item.category].push(item);
    return acc;
  }, {});

  return {
    filteredItems,
    groupedItems,
  };
};
