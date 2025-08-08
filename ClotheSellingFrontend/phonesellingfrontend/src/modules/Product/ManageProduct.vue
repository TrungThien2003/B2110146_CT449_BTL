<template>
    <div>
        <DashboardHeading title="Products" desc="Manage your products">
            <a-button type="primary" @click="() => router.push('/admin/product/add')">
                Create Product
            </a-button>
        </DashboardHeading>

        <div class="mb-10 flex justify-end">
            <a-input-search v-model:value="filter" placeholder="Search by product name..." style="width: 300px"
                :loading="loading" @search="onSearch" />
        </div>

        <a-table :columns="columns" :data-source="productList" :loading="loading" :pagination="pagination" row-key="_id"
            @change="handleTableChange">
            <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'color'">
                    <a-avatar-group>
                        <a-tooltip v-for="color in record.colors" :key="color.name" :title="color.name">
                            <a-avatar :src="color.images?.[0]" />
                        </a-tooltip>
                    </a-avatar-group>
                </template>

                <template v-else-if="column.key === 'price'">
                    <span>{{ formatCurrency(record.price) }}</span>
                </template>

                <template v-else-if="column.key === 'action'">
                    <a-space>
                        <a-button shape="circle">
                            <template #icon>
                                <EyeOutlined />
                            </template>
                        </a-button>
                        <a-button type="primary" shape="circle"
                            @click="() => router.push(`/products/update/${record._id}`)">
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
            </template>
        </a-table>
    </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { refDebounced } from '@vueuse/core';
import {
    Table as ATable,
    Button as AButton,
    InputSearch as AInputSearch,
    Space as ASpace,
    Avatar as AAvatar,
    AvatarGroup as AAvatarGroup,
    Tooltip as ATooltip,
    message
} from 'ant-design-vue';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons-vue';
import productServices from '@/services/productServices';
import DashboardHeading from '@/layouts/dashboard/DashboardHeading.vue';


// --- State & Reactivity ---
const router = useRouter();
const productList = ref([]);
const loading = ref(false);
const filter = ref("");
const debouncedFilter = refDebounced(filter, 800);

const pagination = reactive({
    current: 1,
    pageSize: 10,
    total: 0,
});

// --- Cấu hình cột cho ATable ---
const columns = [
    { title: 'Id', dataIndex: '_id', key: 'id', width: '20%' },
    { title: 'Name', dataIndex: 'name', key: 'name', width: '30%' },
    { title: 'Colors', key: 'color', width: '20%' },
    { title: 'Price', dataIndex: 'price', key: 'price', width: '15%' },
    { title: 'Action', key: 'action', align: 'center', width: '15%' },
];

// --- Helper Functions ---
function formatCurrency(number) {
    if (typeof number !== 'number') return '';
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
    }).format(number);
}

// --- Logic & Data Fetching ---
const fetchProducts = async () => {
    loading.value = true;
    try {
        const params = {
            name: debouncedFilter.value,
            page: pagination.current,
            limit: pagination.pageSize,
        };
        const response = await productServices.fetchProduct(params);
        productList.value = response.data || [];
        pagination.total = response.pagination?.totalCount || 0;
    } catch (error) {
        console.error("Failed to fetch products:", error);
        message.error("Failed to load product list!");
    } finally {
        loading.value = false;
    }
};

const handleDelete = async (id) => {
    console.log('Deleting product with id:', id);
    // Thêm logic xóa và gọi lại fetchProducts()
    // Ví dụ: await productServices.deleteProduct(id); fetchProducts();
    message.success(`Product ${id} deleted successfully!`);
};

const onSearch = () => {
    pagination.current = 1; // Reset về trang 1 khi tìm kiếm
    fetchProducts();
};

const handleTableChange = (pager) => {
    pagination.current = pager.current;
    fetchProducts();
};

// --- Side Effects ---
watch(debouncedFilter, onSearch);
onMounted(fetchProducts);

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
</style>