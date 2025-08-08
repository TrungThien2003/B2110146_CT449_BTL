<template>
    <div>
        <DashboardHeading title="Category" desc="Manage your category">
            <a-button type="primary" @click="() => router.push('/admin/category/add')">
                Create Category
            </a-button>
        </DashboardHeading>

        <div class="mb-10 flex justify-end items-center">
            <a-input-search v-model:value="filter" placeholder="Search Category..." style="width: 300px"
                :loading="loading" />
        </div>

        <a-table :columns="columns" :data-source="categoryList" :loading="loading" row-key="_id">
            <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'action'">

                    <a-space>
                        <a-button shape="circle">
                            <template #icon>
                                <EyeOutlined />
                            </template>
                        </a-button>
                        <a-button type="primary" shape="circle"
                            @click="() => router.push(`/admin/category/update/${record._id}`)">
                            <template #icon>
                                <EditOutlined />
                            </template>
                        </a-button>
                        <a-button type="primary" danger shape="circle" @click="handleDelete(record._id)">
                            <template #icon>
                                <DeleteOutlined />
                            </template>
                        </a-button>
                    </a-space>
                </template>
                <template v-else-if="column.key === 'parentCategory'">
                    <span>{{ record.parentCategory?.name }}</span>
                </template>
            </template>
        </a-table>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { refDebounced } from '@vueuse/core'; // Tương đương useDebounce
import { Table as ATable, Button as AButton, InputSearch as AInputSearch, Space as ASpace, message } from 'ant-design-vue';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons-vue';

import DashboardHeading from '../../layouts/dashboard/DashboardHeading.vue';
import categoryServices from '../../services/categoryServices';

// --- State & Reactivity ---
const categoryList = ref([]);
const loading = ref(false);
const filter = ref("");
const page = ref(0); // Nếu có phân trang, bạn sẽ dùng cái này
const debouncedFilter = refDebounced(filter, 500); // Debounce giá trị filter

const router = useRouter();

// --- Cấu hình cột cho ATable ---
const columns = [
    {
        title: 'Id',
        dataIndex: '_id',
        key: 'id',
    },
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
    },
    {
        title: 'Description',
        dataIndex: 'description',
        key: 'description',
    },
    {
        title: 'Parent Category',
        key: 'parentCategory',
    },
    {
        title: 'Action',
        key: 'action',
        align: 'center',
    },
];

// --- Logic & Functions ---
const fetchCategory = async () => {
    loading.value = true;
    try {
        const params = {
            name: debouncedFilter.value,
            page: page.value,
        };
        const response = await categoryServices.getCategories(params);
        categoryList.value = response.data;
    } catch (error) {
        console.error("Failed to fetch categories:", error);
        message.error("Failed to load categories!");
    } finally {
        loading.value = false;
    }
};

const handleDelete = async (id) => {
    console.log('Deleting item with id:', id);
    // Thêm logic xóa ở đây
    // Ví dụ: await categoryServices.deleteCategory(id);
    // Sau đó gọi lại fetchCategory() để cập nhật danh sách
    message.success(`Category ${id} deleted successfully!`);
};

// --- Side Effects ---
// Sử dụng watch để theo dõi sự thay đổi và gọi API
// Tương đương với useEffect(..., [debouncedSearchTerm])
watch(debouncedFilter, () => {
    fetchCategory();
}, { immediate: true }); // immediate: true sẽ chạy ngay lần đầu khi component được tạo

</script>

<style scoped>
.mb-10 {
    margin-bottom: 2.5rem;
}

.flex {
    display: flex;
}

.justify-end {
    justify-content: flex-end;
}

.items-center {
    align-items: center;
}
</style>-