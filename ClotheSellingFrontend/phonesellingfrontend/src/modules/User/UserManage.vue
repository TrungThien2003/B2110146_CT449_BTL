<template>
    <div>
        <DashboardHeading title="Users" desc="Manage your users">
            <a-button type="primary" @click="() => router.push('/admin/user/add')">
                Create User
            </a-button>
        </DashboardHeading>

        <div class="mb-10 flex justify-end">
            <a-input-search v-model:value="filter" placeholder="Search by user name..." style="width: 300px"
                :loading="loading" @search="onSearch" />
        </div>

        <a-table :columns="columns" :data-source="userList" :loading="loading" :pagination="pagination" row-key="_id"
            @change="handleTableChange">
            <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'role'">
                    <a-tag :color="record.isAdmin ? 'green' : 'blue'">
                        {{ record.isAdmin ? 'Admin' : 'User' }}
                    </a-tag>
                </template>

                <template v-else-if="column.key === 'action'">
                    <a-space>
                        <a-button shape="circle">
                            <template #icon>
                                <EyeOutlined />
                            </template>
                        </a-button>
                        <a-button type="primary" shape="circle"
                            @click="() => router.push(`/users/update/${record._id}`)">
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
import { Table as ATable, Button as AButton, InputSearch as AInputSearch, Space as ASpace, Tag as ATag, message, Modal } from 'ant-design-vue';
import { EyeOutlined, EditOutlined, DeleteOutlined, ExclamationCircleOutlined } from '@ant-design/icons-vue';
import { createVNode } from 'vue';

import DashboardHeading from '../../layouts/dashboard/DashboardHeading.vue';
import UserServices from '@/services/userServices';


// --- State & Reactivity ---
const router = useRouter();
const userList = ref([]);
const loading = ref(false);
const filter = ref("");
const debouncedFilter = refDebounced(filter, 800); // Debounce giá trị tìm kiếm

const pagination = reactive({
    current: 1,
    pageSize: 10,
    total: 0,
});

// --- Cấu hình cột cho ATable ---
const columns = [
    { title: 'Id', dataIndex: '_id', key: 'id', ellipsis: true },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email', ellipsis: true },
    { title: 'Role', dataIndex: 'isAdmin', key: 'role', align: 'center' },
    { title: 'Action', key: 'action', align: 'center' },
];

// --- Logic & Functions ---
const fetchUsers = async () => {
    loading.value = true;
    try {
        const params = {
            name: debouncedFilter.value,
            page: pagination.current,
            limit: pagination.pageSize,
        };
        const response = await UserServices.getAllUsers(params);
        userList.value = response.data || [];
        pagination.total = response.pagination?.totalCount || 0;
    } catch (error) {
        console.error("Failed to fetch users:", error);
        message.error("Failed to load user list!");
    } finally {
        loading.value = false;
    }
};

const handleDelete = (userId) => {
    Modal.confirm({
        title: 'Are you sure you want to delete this user?',
        icon: createVNode(ExclamationCircleOutlined),
        content: 'This action cannot be undone.',
        okText: 'Yes, delete it',
        okType: 'danger',
        cancelText: 'No, cancel',
        async onOk() {
            try {
                // Lấy token từ localStorage hoặc store
                const accessToken = localStorage.getItem('access_token');
                await userServices.deleteUser(userId, accessToken);
                message.success(`User ${userId} deleted successfully!`);
                // Tải lại danh sách user sau khi xóa thành công
                fetchUsers();
            } catch (error) {
                console.error("Failed to delete user:", error);
                message.error("An error occurred while deleting the user.");
            }
        },
    });
};

const onSearch = () => {
    pagination.current = 1; // Reset về trang 1 khi tìm kiếm
    fetchUsers();
};

// Hàm xử lý khi phân trang hoặc sắp xếp thay đổi
const handleTableChange = (pager) => {
    pagination.current = pager.current;
    pagination.pageSize = pager.pageSize;
    fetchUsers();
};

// --- Side Effects ---
// Theo dõi giá trị đã được debounce, khi nó thay đổi thì tìm kiếm
watch(debouncedFilter, () => {
    onSearch();
});

// Fetch dữ liệu lần đầu khi component được tạo
onMounted(fetchUsers);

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