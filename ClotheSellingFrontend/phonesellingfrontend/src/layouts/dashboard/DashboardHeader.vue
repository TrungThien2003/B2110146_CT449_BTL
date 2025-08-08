<template>
    <div class="dashboard-header">
        <div class="header-right">
            <router-link to="/profile" class="header-info">
                <UserOutlined />
                <div v-if="user">
                    <span>{{ user.name }}</span>
                </div>
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { UserOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '../../stores/userStore';
5650

// Get the user store instance
const userStore = useUserStore();

// Create a computed property to access the user data reactively
// This is the equivalent of Redux's useSelector
const user = computed(() => userStore.userData);

console.log('user', user.value);
</script>

<style scoped>
/* In Vue, we use <style scoped> for component-specific styles.
  This is the standard, built-in equivalent to styled-components.
*/
.dashboard-header {
    background-color: white;
    padding: 20px;
    border-bottom: 1px solid #eee;
    display: flex;
    justify-content: flex-end;
    /* Changed from space-between as only one item is present */
    gap: 20px;
}

.header-info {
    display: flex;
    align-items: center;
    /* Vertically align icon and text */
    gap: 12px;
    color: inherit;
    /* Ensure the link color is inherited */
    text-decoration: none;
    /* Remove underline from the link */
}

.header-right {
    display: flex;
    align-items: center;
    gap: 20px;
}
</style>