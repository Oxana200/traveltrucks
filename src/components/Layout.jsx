import { Outlet } from "react-router-dom";
import Header from "./Header";
import { Toaster } from "react-hot-toast";

export default function Layout() {
  return (
    <>
      <Header />

      {/* Глобальний контейнер для тостів */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 40px" }}>
        <Outlet />
      </main>
    </>
  );
}
