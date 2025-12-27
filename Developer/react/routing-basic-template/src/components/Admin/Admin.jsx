import { Link, Navigate, Outlet } from "react-router-dom";

const Admin = () => {
  const user = { role: "admin" };

  if (user.role !== "admin") {
    return <Navigate to="/" />;
  }
  return (
    <div>
      <h2>Admin Panel</h2>
      <ul>
        <li>
          <Link to="/admin/seller">Sales</Link>
        </li>
        <li>
          <Link to="/admin/seller">Seller</Link>
        </li>
      </ul>
      <Outlet />
    </div>
  );
};

export default Admin;
