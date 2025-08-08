<template>
    <div class="dashboard-container">
        <DashboardHeader></DashboardHeader>
        <div class="dashboard-main">
            <Sidebar></Sidebar>
            <div class="dashboard-children">
                <router-view></router-view>
            </div>
        </div>
    </div>
</template>

<script setup>
import DashboardHeader from './DashboardHeader.vue';
import Sidebar from './Sidebar.vue';

// router-view là component toàn cục của vue-router, không cần import.
</script>

<style>
/*
  LƯU Ý: Không dùng 'scoped' cho style của layout.
  Lý do là chúng ta muốn các class như .dashboard-heading có thể được
  sử dụng bởi các component con được render bên trong <router-view>.
*/
.dashboard-heading {
    font-weight: bold;
    font-size: 25px;
    margin-bottom: 5px;
    color: var(--black, #111111);
    /* Thay thế props.theme.black */
}

.dashboard-short-desc {
    font-size: 14px;
    color: var(--gray-80, #808191);
    /* Thay thế props.theme.gray80 */
}

.dashboard-main {
    display: grid;
    grid-template-columns: 300px minmax(0, 1fr);
    padding: 40px 20px;
    gap: 0 40px;
    align-items: start;
}

@media screen and (max-width: 1023.98px) {
    .dashboard-heading {
        font-size: 20px;
    }

    .dashboard-main {
        grid-template-columns: 100%;
        padding: 20px;
    }
}
</style>