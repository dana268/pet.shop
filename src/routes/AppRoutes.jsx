import { Routes, Route } from "react-router-dom";

import Home from "../pages/user/Home";
import Products from "../pages/user/Products";
import ProductDetails from "../pages/user/ProductDetails";
import Pets from "../pages/user/Pets";
import Cart from "../pages/user/Cart";
import Profile from "../pages/user/Profile";
import Login from "../pages/user/Login";
import Register from "../pages/user/Register";
import Feedback from "../pages/user/Feedback";

import Dashboard from "../pages/admin/Dashboard";
import ManageProducts from "../pages/admin/ManageProducts";
import ManageCategories from "../pages/admin/ManageCategories";
import ManagePets from "../pages/admin/ManagePets";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageFeedbacks from "../pages/admin/ManageFeedbacks";

import ProtectedRoute from "../components/common/ProtectedRoute";
import AdminRoute from "../components/common/AdminRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* User Routes */}

      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Products />} />

      <Route
        path="/products/:id"
        element={<ProductDetails />}
      />

      <Route path="/pets" element={<Pets />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/feedback" element={<Feedback />} />

      {/* Protected User Routes */}

      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}

      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <ManageProducts />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/categories"
        element={
          <AdminRoute>
            <ManageCategories />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/pets"
        element={
          <AdminRoute>
            <ManagePets />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/feedbacks"
        element={
          <AdminRoute>
            <ManageFeedbacks />
          </AdminRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;