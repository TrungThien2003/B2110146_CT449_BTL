<template>
    <div>
        <DashboardHeading title="New category" desc="Add new category"></DashboardHeading>

        <a-form ref="formRef" :model="formState" :rules="rules" layout="vertical" @finish="handleAddNewCategory"
            autocomplete="off">
            <div class="form-layout">
                <a-form-item label="Name" name="name">
                    <a-input v-model:value="formState.name" placeholder="Enter your category name" />
                </a-form-item>

                <a-form-item label="Description" name="description">
                    <a-textarea v-model:value="formState.description" placeholder="Enter your description" :rows="4" />
                </a-form-item>
            </div>

            <div class="form-layout">
                <a-form-item label="Parent Category" name="parentCategory">
                    <a-select v-model:value="formState.parentCategory" placeholder="Select parent category..."
                        allow-clear>
                        <a-select-option v-for="cat in categories" :key="cat._id" :value="cat._id">
                            {{ cat.name }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
            </div>

            <a-form-item>
                <a-button type="primary" html-type="submit" :loading="isSubmitting" class="mx-auto w-[200px]">
                    Add new category
                </a-button>
            </a-form-item>
        </a-form>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { Form as AForm, FormItem as AFormItem, Input as AInput, Textarea as ATextarea, Select as ASelect, SelectOption as ASelectOption, Button as AButton, message } from 'ant-design-vue';

import DashboardHeading from '@/layouts/dashboard/DashboardHeading.vue';
import categoryServices from '@/services/categoryServices';

// --- Refs and Reactive State ---
const categories = ref([]);
const isSubmitting = ref(false);
const formRef = ref(); // Ref để truy cập các phương thức của form (như reset)

// Sử dụng reactive cho state của form
const formState = reactive({
    name: "",
    description: "",
    parentCategory: null, // Dùng null thay cho chuỗi rỗng
});

// Định nghĩa rules validation cho form
const rules = {
    name: [{ required: true, message: 'Please enter the category name!', trigger: 'blur' }],
};

// --- Lifecycle Hooks ---
onMounted(() => {
    fetchCategories();
});

// --- Functions ---
const fetchCategories = async () => {
    try {
        const response = await categoryServices.getCategories();
        categories.value = response.data;
    } catch (error) {
        console.error("Failed to fetch categories:", error);
        message.error("Could not load parent categories.");
    }
};

const handleAddNewCategory = async (values) => {
    isSubmitting.value = true;
    // `values` là dữ liệu từ formState đã qua validation
    console.log('Form values:', values);

    // Xử lý giá trị null nếu cần (Ant Design Select với allow-clear đã trả về null)
    const payload = {
        ...values,
        description: values.description || null,
    };

    try {
        const response = await categoryServices.create(payload);
        if (response.data) {
            message.success('Category added successfully!');
            // Reset form về trạng thái ban đầu
            formRef.value.resetFields();
        } else {
            // Giả sử API trả về message lỗi
            message.error(response.message || 'An unknown error occurred.');
        }
    } catch (error) {
        console.error("Failed to add category:", error);
        message.error("An error occurred while adding the category.");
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
</style>