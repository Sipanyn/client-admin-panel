export type TimeUnit = "day" | "week" | "hour";

export interface Manufacturer {
  id: number;
  manufacturerName: string;
  productName: string;
  price: number;
  currency: string;
  remainingTimeValue: number;
  remainingTimeUnit: TimeUnit;
  img: string;
  colorKey: string;
  discount: number;
}

export const manufacturers: Manufacturer[] = [
  {
    id: 11,
    manufacturerName: "tehranWoodFactory",
    productName: "small chair 200 x 300",
    price: 1199,
    currency: "$",
    remainingTimeValue: 4,
    remainingTimeUnit: "day",
    img: "/images/chair3.png",
    colorKey: "brown",
    discount: 10,
  },
  {
    id: 22,
    manufacturerName: "tabrizWoodFactory",
    productName: "Table 400 x 500",
    price: 1299,
    currency: "$",
    remainingTimeValue: 2,
    remainingTimeUnit: "week",
    img: "/images/table2.png",
    colorKey: "dark-brown",
    discount: 15,
  },
  {
    id: 33,
    manufacturerName: "shirazWoodFactory",
    productName: "Italian table 400 x 600",
    price: 399,
    currency: "$",
    remainingTimeValue: 1,
    remainingTimeUnit: "week",
    img: "/images/table1.png",
    colorKey: "oak",
    discount: 5,
  },
];
