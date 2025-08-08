<template>
    <div class="mb-10 flex items-start justify-between">
        <div>
            <h1 class="text-2xl font-bold">{{ title }}</h1>
            <p class="text-sm text-gray-500">{{ desc }}</p>
        </div>

        <slot></slot>
    </div>
</template>

<script setup>
// Sử dụng defineProps để khai báo các props của component
defineProps({
    title: {
        type: String,
        default: "",
    },
    desc: {
        type: String,
        default: "",
    },
});
</script>

<style scoped>
/* Các class như mb-10, flex... là của Tailwind CSS và sẽ hoạt động bình thường.
   Bạn có thể thêm các style riêng cho các class tùy chỉnh ở đây. */
</style>