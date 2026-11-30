import Navbar from "./../Navbar/Navbar";
import Footer from "./../Footer/Footer";
import { Outlet, ScrollRestoration } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <ScrollRestoration />
    </>
  );
}

export default Layout;