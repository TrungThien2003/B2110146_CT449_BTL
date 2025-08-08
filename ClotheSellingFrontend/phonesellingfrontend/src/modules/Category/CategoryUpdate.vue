<template>
    <div>
        <DashboardHeading title="Update category" desc="Update your category information"></DashboardHeading>

        <a-spin :spinning="loading">
            <a-form ref="formRef" :model="formState" :rules="rules" layout="vertical" @finish="handleUpdateCategory"
                autocomplete="off">
                <div class="form-layout">
                    <a-form-item label="Name" name="name">
                        <a-input v-model:value="formState.name" placeholder="Enter category name" />
                    </a-form-item>

                    <a-form-item label="Description" name="description">
                        <a-textarea v-model:value="formState.description" placeholder="Enter description" :rows="4" />
                    </a-form-item>
                </div>

                <div class="form-layout">
                    <a-form-item label="Parent Category" name="parentCategory">
                        <a-select v-model:value="formState.parentCategory" placeholder="Select parent category..."
                            allow-clear>
                            <a-select-option v-for="cat in availableCategories" :key="cat._id" :value="cat._id">
                                {{ cat.name }}
                            </a-select-option>
                        </a-select>
                    </a-form-item>
                </div>

                <a-form-item>
                    <a-button type="primary" html-type="submit" :loading="isSubmitting" class="mx-auto w-[200px]">
                        Update Category
                    </a-button>
                </a-form-item>
            </a-form>
        </a-spin>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Spin as ASpin, Form as AForm, FormItem as AFormItem, Input as AInput, Textarea as ATextarea, Select as ASelect, SelectOption as ASelectOption, Button as AButton, message } from 'ant-design-vue';
import DashboardHeading from '@/layouts/dashboard/DashboardHeading.vue';
import categoryServices from '@/services/categoryServices';


// Giả sử bạn có Pinia store cho user
// import { useUserStore } from '../../stores/user';

// --- State & Reactivity ---
const route = useRoute();
const router = useRouter();
const categoryId = ref(route.params.id); // Lấy ID từ URL

const allCategories = ref([]);
const loading = ref(true); // Trạng thái loading cho toàn bộ component
const isSubmitting = ref(false);
const formRef = ref();

// Dùng `reactive` cho state của form, đây sẽ là nguồn dữ liệu duy nhất
const formState = reactive({
    name: "",
    description: "",
    parentCategory: null,
});

// Validation rules cho form
const rules = {
    name: [{ required: true, message: 'Please enter the category name!', trigger: 'blur' }],
};

// Loại bỏ category hiện tại khỏi danh sách chọn làm cha
const availableCategories = computed(() =>
    allCategories.value.filter(cat => cat._id !== categoryId.value)
);

// --- Data Fetching & Side Effects ---
const fetchAllCategories = async () => {
    try {
        const response = await categoryServices.getCategories();
        allCategories.value = response.data || [];
    } catch (error) {
        console.error("Failed to fetch all categories:", error);
        message.error("Could not load category list.");
    }
};

const fetchCategoryToUpdate = async (id) => {
    if (!id) return;
    loading.value = true;
    try {
        const response = await categoryServices.getCategories({ _id: id });
        const itemToUpdate = response.data?.[0];
        if (itemToUpdate) {
            // Cập nhật trực tiếp vào formState
            formState.name = itemToUpdate.name;
            formState.description = itemToUpdate.description;
            formState.parentCategory = itemToUpdate.parentCategory?._id || null;
        } else {
            message.error("Category not found!");
            router.push('/manage/category'); // Chuyển hướng nếu không tìm thấy
        }
    } catch (error) {
        console.error("Failed to fetch category to update:", error);
        message.error("Failed to load category data.");
    } finally {
        loading.value = false;
    }
};

// --- Lifecycle Hook ---
onMounted(() => {
    // Chạy cả hai hàm fetch khi component được tạo
    fetchAllCategories();
    fetchCategoryToUpdate(categoryId.value);
});

// Theo dõi nếu ID trên URL thay đổi (trường hợp hiếm gặp nhưng good practice)
watch(() => route.params.id, (newId) => {
    if (newId) {
        categoryId.value = newId;
        fetchCategoryToUpdate(newId);
    }
});

// --- Form Submission ---
const handleUpdateCategory = async (values) => {
    isSubmitting.value = true;
    const access_token = localStorage.getItem('access_token'); // Lấy token ngay trước khi gọi API

    // Dữ liệu `values` đã được validate và là dữ liệu mới nhất từ form
    const payload = {
        ...values,
        parentCategory: values.parentCategory || null,
        description: values.description || null,
    };

    try {
        console.log('access_token', access_token);
        const response = await categoryServices.update(categoryId.value, payload, access_token);
        if (response.data) {
            message.success('Category updated successfully!');
            router.push('/admin/category'); // Chuyển hướng về trang danh sách
        } else {
            message.error(response.message || 'An unknown error occurred.');
        }
    } catch (error) {
        console.error("Failed to update category:", error);
        message.error("An error occurred during the update.");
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