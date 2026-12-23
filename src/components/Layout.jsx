import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout({ cartCount }) {
  return (
    <>
      <Navbar cartCount={cartCount} />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;  