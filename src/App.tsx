import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";
import { useLanguageStore } from "./stores/useLanguageStore";
import { Toaster } from "react-hot-toast";
import "./App.css";
import { useStaffAuthStore } from "./stores/staffAuthStore";

function App() {
  const language = useLanguageStore((s) => s.language);
  const init = useStaffAuthStore((s) => s.init);

  useEffect(() => {
    const html = document.documentElement;
    const isFarsi = language === "fa";

    html.dir = isFarsi ? "rtl" : "ltr";
    html.lang = language;

    html.classList.remove("BalooBhaijaan", "MyFont");
    html.classList.add(isFarsi ? "BalooBhaijaan" : "MyFont");
  }, [language]);

  // Restore session from saved token
  useEffect(() => {
    init();
  }, [init]);

  return (
    <>
      <Toaster position="top-right" />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
