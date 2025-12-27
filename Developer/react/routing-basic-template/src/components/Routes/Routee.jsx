import { Routes, Route as MyRoute } from "react-router-dom";

import Admin from "../Admin/Admin";
import Contects from "../conatacts/Contects";
import NotFound from "../NotFound/NotFound";
import SingleProduct from "../Products/SingleProduct";
import Sellers from "../Admin/Sellers";
import Sales from "../Admin/Sales";
import Home from "../Home/Home";
import Products from "../Products/Products";
import Articles from "../Articles/Articles";

const Routee = () => {
  return (
    <Routes>
      <MyRoute path="/" element={<Home />} />
      <MyRoute path="/products" element={<Products />} />
      <MyRoute path="/articles" element={<Articles />} />
      <MyRoute path="/products/:id" element={<SingleProduct />} />
      <MyRoute path="/admin" element={<Admin />}>
        <MyRoute path="sales" element={<Sales />} />
        <MyRoute path="seller" element={<Sellers />} />
      </MyRoute>
      <MyRoute path="/contacts" element={<Contects />} />
      <MyRoute path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Routee;
