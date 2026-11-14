// components/CountrySearch.tsx
import { useState, useRef, useEffect, useMemo } from "react";
import { countries } from "@/constants/countries";
import type { Country } from "@/constants/countries";
import styles from "./countrySearch.module.css";
import i18n from "../i18n";

interface CountrySearchProps {
  onSelect: (country: Country) => void;
  value: string;
  placeholder?: string;
}

const CountrySearch = ({
  onSelect,
  value,
  placeholder,
}: CountrySearchProps) => {
  const isFa = i18n.language === "fa";

  // 1. Calculate the country dynamically. No state needed for this.
  const selectedCountry = useMemo(() => {
    return (
      countries.find(
        (c) => c.name === value || c.faName === value || c.code === value,
      ) || null
    );
  }, [value]);

  // 2. Only use state for things that change via user interaction (like typing)
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // 3. Logic to determine what the input shows
  const displayValue = isOpen
    ? searchTerm
    : selectedCountry
      ? isFa
        ? selectedCountry.faName
        : selectedCountry.name
      : value;

  // 4. Filter logic
  const filteredCountries = useMemo(() => {
    return countries.filter(
      (country) =>
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.faName.includes(searchTerm),
    );
  }, [searchTerm]);

  // Outside click logic
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (country: Country) => {
    setSearchTerm("");
    onSelect(country); // Send the object back to parent
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <input
        autoComplete="off"
        type="text"
        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-wood focus:border-wood outline-none transition-colors dark:text-white dark:bg-transparent dark:placeholder:text-gray-400 placeholder:text-gray-400 border-gray-400"
        placeholder={placeholder}
        value={displayValue}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
      />

      {isOpen && (
        <ul
          className={`absolute z-50 w-full mt-2 bg-white dark:bg-zinc-900 rounded-lg ring-2 ring-wood dark:border-gray-700 shadow-lg max-h-60 overflow-y-auto ${styles.countrySearch}`}
        >
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <li
                key={country.code}
                className="px-4 py-2 hover:bg-wood dark:text-white cursor-pointer text-sm flex items-center gap-2"
                onClick={() => handleSelect(country)}
              >
                <i className="bi bi-geo-alt"></i>
                <span>{isFa ? country.faName : country.name}</span>
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-gray-500 text-sm">
              {isFa ? "کشوری پیدا نشد" : "No country found"}
            </li>
          )}
        </ul>
      )}
    </div>
  );
};

export default CountrySearch;
