import { defineStore } from "pinia";
import UserServices from "../services/userServices";
import cartServices from "../services/cartServices"; // Giả sử service này cũng được dùng

export const useUserStore = defineStore("user", {
  // Tương đương với initial state trong Redux
  state: () => ({
    userData: {
      id: "",
      name: "",
      email: "",
      isAdmin: false,
      accessToken: null,
      // Có thể thêm trạng thái giỏ hàng ở đây nếu cần
      cart: [],
    },
  }),

  // Tương đương với selectors trong Redux
  getters: {
    isLoggedIn: (state) => !!state.accessToken,
  },

  // Tương đương với reducers/actions/thunks trong Redux
  actions: {
    updateUser(payload) {
      // Cập nhật state một cách trực tiếp
      this.id = payload.id;
      this.name = payload.name;
      this.email = payload.email;
      this.isAdmin = payload.isAdmin;
      this.accessToken = payload.accessToken;
    },

    // Action bất đồng bộ để lấy dữ liệu từ API
    async fetchUserDetails(userId, token) {
      try {
        // Lấy thông tin chi tiết user
        const userRes = await UserServices.getDetails(userId, token);
        const userData = userRes.data;

        // Lấy thông tin giỏ hàng
        const cartRes = await cartServices.getCart(userId);
        this.cart = cartRes.data;

        // Cập nhật store bằng action khác hoặc trực tiếp
        this.updateUser({
          id: userId,
          name: userData.name,
          email: userData.email,
          isAdmin: userData.isAdmin,
          accessToken: token,
        });
      } catch (error) {
        console.error("Không thể lấy thông tin chi tiết user:", error);
        // Có thể reset state hoặc xử lý lỗi ở đây
        this.resetUser();
      }
    },

    resetUser() {
      this.id = "";
      this.name = "";
      this.email = "";
      this.isAdmin = false;
      this.accessToken = null;
      this.cart = [];
      localStorage.removeItem("access_token");
    },
  },
});
