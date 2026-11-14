// src/data/countries.ts

// 1. Define the type for a single country
export interface Country {
  code: string;
  name: string; // English
  faName: string; // Farsi
}

// 2. Apply the type to the array
export const countries: Country[] = [
  { code: "AF", name: "Afghanistan", faName: "افغانستان" },
  { code: "AL", name: "Albania", faName: "آلبانی" },
  { code: "DZ", name: "Algeria", faName: "الجزایر" },
  { code: "AR", name: "Argentina", faName: "آرژانتین" },
  { code: "AU", name: "Australia", faName: "استرالیا" },
  { code: "BR", name: "Brazil", faName: "برزیل" },
  { code: "CA", name: "Canada", faName: "کانادا" },
  { code: "CN", name: "China", faName: "چین" },
  { code: "EG", name: "Egypt", faName: "مصر" },
  { code: "FR", name: "France", faName: "فرانسه" },
  { code: "DE", name: "Germany", faName: "آلمان" },
  { code: "IN", name: "India", faName: "هند" },
  { code: "IR", name: "Iran", faName: "ایران" },
  { code: "IT", name: "Italy", faName: "ایتالیا" },
  { code: "JP", name: "Japan", faName: "ژاپن" },
  { code: "MX", name: "Mexico", faName: "مکزیک" },
  { code: "NL", name: "Netherlands", faName: "هلند" },
  { code: "NZ", name: "New Zealand", faName: "نیوزیلند" },
  { code: "NG", name: "Nigeria", faName: "نیجریه" },
  { code: "PK", name: "Pakistan", faName: "پاکستان" },
  { code: "SA", name: "Saudi Arabia", faName: "عربستان سعودی" },
  { code: "KR", name: "South Korea", faName: "کره جنوبی" },
  { code: "ES", name: "Spain", faName: "اسپانیا" },
  { code: "TR", name: "Turkey", faName: "ترکیه" },
  { code: "AE", name: "United Arab Emirates", faName: "امارات متحده عربی" },
  { code: "GB", name: "United Kingdom", faName: "بریتانیا" },
  { code: "US", name: "United States", faName: "ایالات متحده آمریکا" },
];
