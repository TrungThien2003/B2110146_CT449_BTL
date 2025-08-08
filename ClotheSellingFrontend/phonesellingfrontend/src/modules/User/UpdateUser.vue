<template>
    <div>
        <DashboardHeading title="Update User" desc="Update user information"></DashboardHeading>

        <a-spin :spinning="loading">
            <a-form ref="formRef" :model="formState" :rules="rules" layout="vertical" @finish="handleUpdateUser"
                autocomplete="off">
                <div class="form-layout">
                    <a-form-item label="Name" name="name">
                        <a-input v-model:value="formState.name" placeholder="Enter user name" />
                    </a-form-item>

                    <a-form-item label="Email" name="email">
                        <a-input v-model:value="formState.email" placeholder="Enter user email" disabled />
                        <p class="text-sm text-gray-500 mt-1">Email không thể thay đổi.</p>
                    </a-form-item>
                </div>

                <div class="form-layout">
                    <a-form-item label="Role" name="isAdmin">
                        <a-radio-group v-model:value="formState.isAdmin">
                            <a-radio :value="true">Admin</a-radio>
                            <a-radio :value="false">User</a-radio>
                        </a-radio-group>
                    </a-form-item>
                </div>

                <a-form-item>
                    <a-button type="primary" html-type="submit" :loading="isSubmitting"
                        class="mx-auto w-[200px] rounded-full uppercase">
                        Update User
                    </a-button>
                </a-form-item>
            </a-form>
        </a-spin>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Spin as ASpin, Form as AForm, FormItem as AFormItem, Input as AInput, RadioGroup as ARadioGroup, Radio as ARadio, Button as AButton, message } from 'ant-design-vue';

import DashboardHeading from '../../layouts/dashboard/DashboardHeading.vue';
import userServices from '../../services/userServices';

// --- State & Reactivity ---
const route = useRoute();
const router = useRouter();
const userId = ref(route.params.id); // Lấy ID từ URL

const loading = ref(true); // Trạng thái loading cho toàn bộ component
const isSubmitting = ref(false);
const formRef = ref();

// Dùng `reactive` cho state của form, đây là nguồn dữ liệu duy nhất
const formState = reactive({
    name: "",
    email: "",
    isAdmin: false,
});

// Định nghĩa rules validation cho form
const rules = {
    name: [{ required: true, message: 'Please enter the user name!', trigger: 'blur' }],
};

// --- Data Fetching & Side Effects ---
const fetchUserToUpdate = async (id) => {
    if (!id) return;
    loading.value = true;
    const accessToken = localStorage.getItem('access_token');

    try {
        const response = await userServices.getDetails(id, accessToken);
        const userToUpdate = response.data;

        if (userToUpdate) {
            // Cập nhật trực tiếp vào formState, đây là cách làm chuẩn trong Vue
            formState.name = userToUpdate.name;
            formState.email = userToUpdate.email;
            formState.isAdmin = userToUpdate.isAdmin;
        } else {
            message.error("User not found!");
            router.push('/manage/user'); // Chuyển hướng nếu không tìm thấy
        }
    } catch (error) {
        console.error("Failed to fetch user to update:", error);
        message.error("Failed to load user data.");
    } finally {
        loading.value = false;
    }
};

// --- Lifecycle Hook ---
onMounted(() => {
    fetchUserToUpdate(userId.value);
});

// Theo dõi nếu ID trên URL thay đổi
watch(() => route.params.id, (newId) => {
    if (newId) {
        userId.value = newId;
        fetchUserToUpdate(newId);
    }
});

// --- Form Submission ---
const handleUpdateUser = async (values) => {
    isSubmitting.value = true;
    const accessToken = localStorage.getItem('access_token');

    // Dữ liệu `values` đã được validate và là dữ liệu mới nhất từ form
    // Không cần thêm confirmPassword nếu API update không yêu cầu
    const payload = { ...values };

    try {
        const response = await userServices.updateUser(userId.value, payload, accessToken);
        if (response.data) {
            message.success('User updated successfully!');
            router.push('/manage/user'); // Chuyển hướng về trang danh sách
        } else {
            message.error(response.message || 'An unknown error occurred.');
        }
    } catch (error) {
        console.error("Failed to update user:", error);
        message.error(error.response?.data?.message || "An error occurred during the update.");
    } finally {
        isSubmitting.value = false;
    }
};
</script>

<style scoped>
.form-layout {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    margin-bottom: 20px;
}

@media screen and (max-width: 767.98px) {
    .form-layout {
        grid-template-columns: 1fr;
    }
}

.mx-auto {
    margin-left: auto;
    margin-right: auto;
}

.w-\[200px\] {
    width: 200px;
}

.rounded-full {
    border-radius: 9999px;
}

.uppercase {
    text-transform: uppercase;
}

.text-sm {
    font-size: 0.875rem;
    /* 14px */
}

.text-gray-500 {
    color: #6b7280;
}

.mt-1 {
    margin-top: 0.25rem;
    /* 4px */
}
</style>