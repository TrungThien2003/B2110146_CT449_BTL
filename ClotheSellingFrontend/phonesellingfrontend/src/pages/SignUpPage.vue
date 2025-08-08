<template>
    <div class="register-container">
        <div class="register-image">
            <img src="/side-pic.jpg" alt="Register Background" />
        </div>

        <div class="register-form">
            <h2>Đăng ký</h2>

            <a-form :model="formState" :rules="rules" layout="vertical" @finish="handleSubmit" class="space-y-4">
                <a-form-item label="Name" name="name">
                    <a-input v-model:value="formState.name" placeholder="Nhập họ và tên" />
                </a-form-item>

                <a-form-item label="Email" name="email">
                    <a-input v-model:value="formState.email" placeholder="Nhập địa chỉ email" />
                </a-form-item>

                <a-form-item label="Password" name="password">
                    <a-input-password v-model:value="formState.password" placeholder="Nhập mật khẩu" />
                </a-form-item>

                <a-form-item label="Confirm Password" name="confirmPassword">
                    <a-input-password v-model:value="formState.confirmPassword" placeholder="Xác nhận lại mật khẩu" />
                </a-form-item>

                <a-form-item>
                    <a-button type="primary" html-type="submit" :loading="isLoading" block>
                        Đăng ký
                    </a-button>
                </a-form-item>
            </a-form>

            <p class="login-link">
                Bạn đã có tài khoản?
                <router-link to="/sign-in">Đăng nhập ngay!</router-link>
            </p>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
    Form as AForm,
    FormItem as AFormItem,
    Input as AInput,
    InputPassword as AInputPassword,
    Button as AButton,
    message
} from 'ant-design-vue';


// --- State Management ---
// Sử dụng reactive cho state của form giúp code gọn hơn
const formState = reactive({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
});
const isLoading = ref(false);

// --- Hooks ---
const router = useRouter();

// --- Validation Rules ---
// Tạo một hàm validator tùy chỉnh để kiểm tra mật khẩu khớp nhau
const validateConfirmPassword = (rule, value) => {
    if (value === '') {
        return Promise.reject('Vui lòng xác nhận lại mật khẩu!');
    } else if (value !== formState.password) {
        return Promise.reject("Mật khẩu xác nhận không khớp!");
    } else {
        return Promise.resolve();
    }
};

// Định nghĩa các quy tắc validation cho form
const rules = {
    name: [{ required: true, message: 'Vui lòng nhập họ và tên!', trigger: 'blur' }],
    email: [
        { required: true, message: 'Vui lòng nhập email!', trigger: 'blur' },
        { type: 'email', message: 'Email không hợp lệ!', trigger: 'blur' },
    ],
    password: [
        { required: true, message: 'Vui lòng nhập mật khẩu!', trigger: 'blur' },
        { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự!', trigger: 'blur' },
    ],
    confirmPassword: [
        { required: true, validator: validateConfirmPassword, trigger: 'blur' }
    ],
};

// --- Methods ---
// Thay thế cho handleSubmit và logic trong useEffect
const handleSubmit = async (values) => {
    isLoading.value = true;
    try {
        const response = await UserServices.register(values);

        if (response.status === 'Ok' || response.data) {
            message.success("Đăng ký thành công!");
            router.push('/sign-in');
        } else {
            message.error(response.message || 'Đăng ký thất bại.');
        }
    } catch (error) {
        console.error('Lỗi đăng ký:', error);
        message.error(error.response?.data?.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
        isLoading.value = false;
    }
};
</script>

<style scoped>
.register-container {
    display: flex;
    height: 100vh;
    width: 100%;
}

.register-image {
    flex: 1;
    display: none;
    /* Ẩn trên màn hình nhỏ */
}

.register-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.register-form {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 2rem;
    background-color: #f9fafb;
}

.register-form h2 {
    font-size: 2rem;
    font-weight: bold;
    margin-bottom: 1.5rem;
    color: #111827;
}

.register-form .ant-form {
    width: 100%;
    max-width: 400px;
}

.login-link {
    margin-top: 1.5rem;
    color: #4b5563;
}

.login-link a {
    color: #4f46e5;
    font-weight: 500;
    text-decoration: none;
}

.login-link a:hover {
    text-decoration: underline;
}

@media (min-width: 768px) {
    .register-image {
        display: block;
    }
}

.space-y-4>*:not([hidden])~*:not([hidden]) {
    --tw-space-y-reverse: 0;
    margin-top: calc(1rem * calc(1 - var(--tw-space-y-reverse)));
    margin-bottom: calc(1rem * var(--tw-space-y-reverse));
}
</style>