import { Outlet } from "react-router-dom";
import Header from "./Header";
import { Toaster } from "react-hot-toast";
import styles from "./Layout.module.css";

export default function Layout() {
  return (
    <>
      <Header />

      <Toaster
        position="top-right"
        toastOptions={{ duration: 3000 }}
      />

      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
