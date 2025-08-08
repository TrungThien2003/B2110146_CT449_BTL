<template>
    <div>
        <DashboardHeading title="New User" desc="Add a new user to the system"></DashboardHeading>

        <a-form ref="formRef" :model="formState" :rules="rules" layout="vertical" @finish="handleAddNewUser"
            autocomplete="off">
            <div class="form-layout">
                <a-form-item label="Name" name="name">
                    <a-input v-model:value="formState.name" placeholder="Enter user name" />
                </a-form-item>

                <a-form-item label="Email" name="email">
                    <a-input v-model:value="formState.email" placeholder="Enter user email" />
                </a-form-item>
            </div>

            <div class="form-layout">
                <a-form-item label="Password" name="password">
                    <a-input-password v-model:value="formState.password" placeholder="Enter user password" />
                </a-form-item>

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
                    Add new user
                </a-button>
            </a-form-item>
        </a-form>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { Form as AForm, FormItem as AFormItem, Input as AInput, InputPassword as AInputPassword, RadioGroup as ARadioGroup, Radio as ARadio, Button as AButton, message } from 'ant-design-vue';

import DashboardHeading from '../../layouts/dashboard/DashboardHeading.vue';
import userServices from '../../services/userServices';

// --- Refs and Reactive State ---
const isSubmitting = ref(false);
const formRef = ref(); // Ref để truy cập các phương thức của form (như reset)

// Sử dụng reactive cho state của form, đây là nguồn dữ liệu duy nhất
const formState = reactive({
    name: "",
    email: "",
    password: "",
    isAdmin: false, // Mặc định là User
});

// Định nghĩa rules validation cho form
const rules = {
    name: [{ required: true, message: 'Please enter the user name!', trigger: 'blur' }],
    email: [
        { required: true, message: 'Please enter the user email!', trigger: 'blur' },
        { type: 'email', message: 'The input is not valid E-mail!', trigger: 'blur' },
    ],
    password: [
        { required: true, message: 'Please enter the password!', trigger: 'blur' },
        { min: 6, message: 'Password must be at least 6 characters!', trigger: 'blur' },
    ],
};

// --- Functions ---
const handleAddNewUser = async (values) => {
    isSubmitting.value = true;

    // `values` là dữ liệu từ formState đã qua validation
    // Tạo payload để gửi đi, thêm confirmPassword nếu backend yêu cầu
    const payload = {
        ...values,
        confirmPassword: values.password,
    };

    try {
        const response = await userServices.register(payload);
        if (response.data) {
            message.success('User created successfully!');
            // Reset form về trạng thái ban đầu
            formRef.value.resetFields();
        } else {
            // Giả sử API trả về message lỗi
            message.error(response.message || 'An unknown error occurred.');
        }
    } catch (error) {
        console.error("Failed to add user:", error);
        message.error(error.response?.data?.message || "An error occurred while creating the user.");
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
</style>