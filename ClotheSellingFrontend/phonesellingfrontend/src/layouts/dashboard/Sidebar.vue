<template>
    <div class="sidebar">
        <router-link to="/" class="logos flex items-center">
            <img src="/side-pic.jpg" alt="decathon" class="logo mx-0" />
            <span class="p-2 hidden lg:inline-block flex-shrink-0">Deathron</span>
        </router-link>

        <div v-for="link in sidebarLinks" :key="link.title">
            <div v-if="link.onClick" class="menu-item" @click="handleLogout">
                <component :is="link.icon" class="menu-icon"></component>
                <span class="menu-text">{{ link.title }}</span>
            </div>
            <router-link v-else :to="link.url" class="menu-item">
                <component :is="link.icon" class="menu-icon"></component>
                <span class="menu-text">{{ link.title }}</span>
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import IconDashboard from '../../components/icons/IconDashboard.vue';
import IconCategory from '../../components/icons/IconCategory.vue';
import IconUser from "../../components/icons/IconUser.vue";
import IconProduct from '../../components/icons/IconProduct.vue';
import IconLogout from '../../components/icons/IconLogout.vue';

const router = useRouter();

const sidebarLinks = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: IconDashboard,
    },
    {
        title: "Category",
        url: "/admin/category",
        icon: IconCategory,
    },
    {
        title: "User",
        url: "/admin/user",
        icon: IconUser,
    },

    {
        title: "Product",
        url: "/admin/product",
        icon: IconProduct,
    },

    {
        title: "Logout",
        url: "/log-out",
        icon: IconLogout,
        onClick: true, // Đánh dấu để xử lý đặc biệt
    },
];

const handleLogout = async () => {
    await UserServices.logout()
}
</script>

<style scoped>
.sidebar {
    width: 300px;
    background: #ffffff;
    box-shadow: 10px 10px 20px rgba(218, 213, 213, 0.15);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}

.menu-item {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 14px 20px;
    font-weight: 500;
    /* Thay thế props.theme.gray80 bằng biến CSS */
    color: var(--gray-80, #808191);
    margin-bottom: 20px;
    cursor: pointer;
    text-decoration: none;
}

/* Vue Router thêm class `router-link-active` cho link đang active.
  Chúng ta sẽ sử dụng nó thay cho class `active`.
*/
.menu-item.router-link-active,
.menu-item:hover {
    background: #f1fbf7;
    /* Thay thế props.theme.primary bằng biến CSS */
    color: var(--primary-color, #2ebac1);
}

.logos {
    padding: 20px;
    text-decoration: none;
    color: initial;
}

.logos .logo {
    max-width: 40px;
    /* Thêm style để logo không quá lớn */
}

.menu-icon {
    width: 24px;
    /* Hoặc kích thước bạn mong muốn, ví dụ: 20px */
    height: 24px;
}

@media screen and (max-width: 1023.98px) {
    .sidebar {
        display: none;
    }
}
</style>