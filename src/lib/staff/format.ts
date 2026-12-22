import i18n from "@/utlities/i18n";
import englishToPersianNumber from "@/utlities/englishToPersianNumber";

// 1234567 -> "1,234,567", or the same with Persian digits when the language is Persian.
export const formatNumber = (value: number) => {
  const text = value.toLocaleString("en-US");
  return i18n.language === "fa" ? String(englishToPersianNumber(text)) : text;
};
