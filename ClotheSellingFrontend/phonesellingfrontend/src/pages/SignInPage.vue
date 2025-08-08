<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { jwtDecode } from 'jwt-decode';
import { useUserStore } from '../stores/userStore'; // Đường dẫn tới Pinia store
import UserServices from '../services/userServices';
import * as mess from '../components/Message/Message'; // Giả sử bạn có component Message cho Vue

// --- State Management ---
// Tương đương với useState
const email = ref('');
const password = ref('');
const isLoading = ref(false); // Thêm trạng thái loading để cải thiện UX

// --- Hooks ---
// Tương đương với useNavigate
const router = useRouter();
// Sử dụng Pinia store (tương đương useDispatch/useSelector)
const userStore = useUserStore();

// --- Methods ---
// Tương đương với hàm handleLogin và logic trong useEffect
console.log('SignInPage mounted'); // Debug log để kiểm tra khi component được mount
const handleLogin = async () => {
    if (isLoading.value) return; // Ngăn chặn việc click nhiều lần
    isLoading.value = true;

    try {
        // Gọi API login, tương đương với mutation.mutate()
        const response = await UserServices.login({
            email: email.value,
            password: password.value,
        });
        console.log('resonise', response)

        const accessToken = response?.access_token;
        if (!accessToken) {
            throw new Error('Access token không tồn tại');
        }

        mess.success("Đăng Nhập Thành Công!!!");

        // Lưu token vào localStorage
        localStorage.setItem('access_token', accessToken);

        // Giải mã token để lấy thông tin user
        const userInfo = jwtDecode(accessToken);
        console.log("user info", userInfo);

        // Gọi action trong Pinia store để lấy và cập nhật thông tin chi tiết của user
        // Logic này được chuyển vào trong store để quản lý tập trung
        console.log("accessToken", accessToken);
        await userStore.fetchUserDetails(userInfo.id, accessToken);

        // Điều hướng dựa trên vai trò của user
        if (userInfo.isAdmin) {
            router.push('/admin');
        } else {
            router.push('/');
        }
    } catch (error) {
        console.error('Lỗi đăng nhập:', error);
        mess.error(error.response?.data?.message || 'Email hoặc mật khẩu không chính xác.');
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="login-container">
        <!-- Cột trái - Hình ảnh -->
        <div class="login-image">
            <img src="/side-pic.jpg" alt="Login Background" />
        </div>

        <!-- Cột phải - Form đăng nhập -->
        <div class="login-form">
            <h2>Đăng nhập</h2>
            <form @submit.prevent="handleLogin" class="space-y-6">
                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <div class="mt-1">
                        <input id="email" type="email" placeholder="Nhập địa chỉ email" v-model="email"
                            class="w-full px-3 py-2 text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            required />
                    </div>
                </div>

                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700">
                        Mật khẩu
                    </label>
                    <div class="mt-1">
                        <input id="password" type="password" placeholder="Nhập mật khẩu" v-model="password"
                            class="w-full px-3 py-2 text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            required />
                    </div>
                </div>

                <div>
                    <button type="submit"
                        class="w-full px-4 py-2 font-semibold text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        Tiếp tục
                    </button>
                </div>
            </form>

            <div class="social-login">
                <p>Hoặc đăng nhập với</p>
                <div class="social-icons">
                    <button
                        class="google w-full p-3 mt-2 border-none bg-[#2d4f9e] text-white rounded-md text-base cursor-pointer">
                        G
                    </button>
                    <button
                        class="facebook w-full p-3 mt-2 border-none bg-[#2d4f9e] text-white rounded-md text-base cursor-pointer">
                        F
                    </button>
                    <!-- <button class="apple"></button> -->
                </div>
            </div>

            <p class="register-link">
                Bạn chưa có tài khoản Decathlon?
                <a href="/sign-up">Đăng ký ngay!</a>
            </p>
        </div>
    </div>

</template>

<style scoped>
/* Import file CSS của bạn, 'scoped' đảm bảo style chỉ ảnh hưởng đến component này */
@import "../styles/login.css";

/* Thêm style cho trạng thái disabled của button để cải thiện UX */
button:disabled {
    background-color: #a0aec0;
    cursor: not-allowed;
}
</style>