import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import SignInPage from "../pages/SignInPage.vue";
import DashboardLayout from "../layouts/dashboard/DashboardLayout.vue";
import DashboardPage from "../pages/DashboardPage/DashboardPage.vue";
import ManageCategory from "../modules/Category/ManageCategory.vue";
import CategoryAddNew from "../modules/Category/CategoryAddNew.vue";
import UserManage from "../modules/User/UserManage.vue";
import UserAddNew from "../modules/User/UserAddNew.vue";
import ProductAddNew from "../modules/Product/ProductAddNew.vue";
import ManageProduct from "../modules/Product/ManageProduct.vue";
import CategoryUpdate from "../modules/Category/CategoryUpdate.vue";
import ProductUpdate from "../modules/Product/ProductUpdate.vue";
import UpdateUser from "../modules/User/UpdateUser.vue";
import SignUpPage from "@/pages/SignUpPage.vue";

// Định nghĩa một mảng các đối tượng route
const routes = [
  {
    path: "/", // Đường dẫn URL
    name: "Home", // Tên của route (hữu ích cho việc điều hướng)
    component: HomePage, // Component sẽ được hiển thị
  },
  {
    path: "/sign-in",
    name: "SignIn",
    component: SignInPage,
  },
  {
    path: "/sign-up",
    name: "SignUp",
    component: SignUpPage,
  },

  {
    path: "/admin", // Đặt một tiền tố chung cho các trang quản trị
    component: DashboardLayout,
    children: [
      // Các route con sẽ được render bên trong <RouterView> của DashboardLayout
      // Lưu ý: path ở đây không có dấu '/' ở đầu
      { path: "", name: "Dashboard", component: DashboardPage }, // /admin
      { path: "category", name: "ManageCategory", component: ManageCategory }, // /admin/category
      {
        path: "category/add",
        name: "CategoryAddNew",
        component: CategoryAddNew,
      }, // /admin/category/add
      {
        path: "category/update/:id",
        name: "CategoryUpdate",
        component: CategoryUpdate,
      },
      { path: "user", name: "UserManage", component: UserManage }, // /admin/user
      { path: "user/add", name: "UserAddNew", component: UserAddNew }, // /admin/user/add
      { path: "user/update/:id", name: "UpdateUser", component: UpdateUser }, // /admin/user/update/:id
      { path: "product", name: "ManageProduct", component: ManageProduct }, // /admin/product
      { path: "product/add", name: "ProductAddNew", component: ProductAddNew }, // /admin/product/add
      {
        path: "product/update/:id",
        name: "ProductUpdate",
        component: ProductUpdate,
      }, // /admin/product/update/:id
      // ... các route quản trị khác ...
    ],
  },
];

console.log("📦 All routes:", routes);

// Tạo instance của router
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes, // Viết tắt của routes: routes
});

export default router;
