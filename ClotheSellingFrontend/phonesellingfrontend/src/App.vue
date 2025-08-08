<script setup>
import { message } from 'ant-design-vue';
import { onMounted } from 'vue';

// Gọi API này để đăng ký message với ứng dụng
const [messageApi, contextHolder] = message.useMessage();

// Tạo một instance global (tùy chọn nhưng tiện lợi)
onMounted(() => {
  window.$message = messageApi;
});
</script>


<template>
  <div>

    <main>
      <RouterView />
    </main>
  </div>
</template>