<template>
    <div>
        <DashboardHeading title="Update Product" desc="Update product information and its variants" />

        <a-spin :spinning="loading">
            <a-form v-if="!loading" ref="formRef" :model="product" layout="vertical" @finish="handleFormSubmit"
                autocomplete="off">
                <a-card title="General Information" class="mb-5">
                    <a-row :gutter="20">
                        <a-col :span="12">
                            <a-form-item label="Product Name" name="name"
                                :rules="[{ required: true, message: 'Please enter product name!' }]">
                                <a-input v-model:value="product.name" placeholder="Enter product name" />
                            </a-form-item>
                        </a-col>
                        <a-col :span="12">
                            <a-form-item label="Category" name="category"
                                :rules="[{ required: true, message: 'Please select a category!' }]">
                                <a-select v-model:value="product.category" placeholder="Select a category">
                                    <a-select-option v-for="cat in categoryList" :key="cat._id" :value="cat._id">
                                        {{ cat.name }}
                                    </a-select-option>
                                </a-select>
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-row :gutter="20">
                        <a-col :span="12">
                            <a-form-item label="Price" name="price"
                                :rules="[{ required: true, message: 'Please enter the price!' }]">
                                <a-input-number v-model:value="product.price" style="width: 100%" addon-after="VND"
                                    :min="0" />
                            </a-form-item>
                        </a-col>
                        <a-col :span="12">
                            <a-form-item label="Total Stock" name="stocks">
                                <a-input-number v-model:value="product.stocks" style="width: 100%" :min="0" disabled />
                            </a-form-item>
                        </a-col>
                    </a-row>
                    <a-form-item label="Description" name="description">
                        <a-textarea v-model:value="product.description" :rows="4"
                            placeholder="Enter product description" />
                    </a-form-item>
                </a-card>

                <a-space direction="vertical" style="width: 100%">
                    <a-card v-for="(color, colorIndex) in product.colors" :key="colorIndex" class="variant-card">
                        <template #title>
                            <div class="flex justify-between items-center">
                                <span>Variant #{{ colorIndex + 1 }}</span>
                                <a-button type="primary" danger @click="removeColor(colorIndex)"
                                    v-if="product.colors.length > 1">
                                    Remove Variant
                                </a-button>
                            </div>
                        </template>

                        <a-row :gutter="20">
                            <a-col :span="12">
                                <a-form-item label="Color Name" :name="['colors', colorIndex, 'name']"
                                    :rules="[{ required: true, message: 'Color name is required!' }]">
                                    <a-select v-model:value="color.name" placeholder="Select a color">
                                        <a-select-option v-for="c in colorOptions" :key="c" :value="c">{{ c
                                        }}</a-select-option>
                                    </a-select>
                                </a-form-item>
                            </a-col>
                            <a-col :span="12">
                                <a-form-item label="Images" :name="['colors', colorIndex, 'images']"
                                    :rules="[{ required: true, message: 'At least one image is required!' }]">
                                    <a-upload v-model:file-list="color.fileList" list-type="picture-card"
                                        :custom-request="(options) => handleImageUpload(colorIndex, options)"
                                        @preview="handlePreview" multiple>
                                        <div v-if="color.fileList.length < 8">
                                            <PlusOutlined />
                                            <div style="margin-top: 8px">Upload</div>
                                        </div>
                                    </a-upload>
                                </a-form-item>
                            </a-col>
                        </a-row>

                        <a-divider>Sizes & Quantities</a-divider>
                        <div v-for="(size, sizeIndex) in color.sizes" :key="sizeIndex"
                            class="flex items-center gap-4 mb-3">
                            <a-form-item :name="['colors', colorIndex, 'sizes', sizeIndex, 'name']"
                                :rules="[{ required: true, message: 'Size is required!' }]" no-style>
                                <a-select v-model:value="size.name" placeholder="Size" style="width: 120px">
                                    <a-select-option v-for="s in sizeOptions" :key="s" :value="s">{{ s
                                    }}</a-select-option>
                                </a-select>
                            </a-form-item>
                            <a-form-item :name="['colors', colorIndex, 'sizes', sizeIndex, 'quantity']"
                                :rules="[{ required: true, message: 'Qty is required!' }]" no-style>
                                <a-input-number v-model:value="size.quantity" placeholder="Quantity" :min="0" />
                            </a-form-item>
                            <MinusCircleOutlined @click="removeSize(colorIndex, sizeIndex)"
                                v-if="color.sizes.length > 1" />
                        </div>
                        <a-button type="dashed" @click="addSize(colorIndex)" block>
                            <PlusOutlined /> Add Size
                        </a-button>
                    </a-card>
                </a-space>

                <a-button type="dashed" @click="addColor" block class="my-5">
                    <PlusOutlined /> Add Product Variant
                </a-button>

                <a-form-item class="text-center">
                    <a-button type="primary" html-type="submit" :loading="isSubmitting" size="large">
                        Update Product
                    </a-button>
                </a-form-item>
            </a-form>
        </a-spin>

        <a-modal :visible="previewVisible" :title="previewTitle" :footer="null" @cancel="handleCancel">
            <img alt="example" style="width: 100%" :src="previewImage" />
        </a-modal>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
    Spin as ASpin, Form as AForm, FormItem as AFormItem, Input as AInput, Textarea as ATextarea, Select as ASelect, SelectOption as ASelectOption,
    Button as AButton, InputNumber as AInputNumber, Row as ARow, Col as ACol, Card as ACard, Space as ASpace, Divider as ADivider,
    Upload as AUpload, Modal as AModal, message
} from 'ant-design-vue';
import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons-vue';

import DashboardHeading from '../../layouts/dashboard/DashboardHeading.vue';
import productServices from '../../services/productServices';
import categoryServices from '../../services/categoryServices';

// --- Options and State ---
const route = useRoute();
const router = useRouter();
const productId = ref(route.params.id);

const colorOptions = ['Green', 'Yellow', 'Blue', 'Black', 'Gray', 'White', 'Red', 'Pink'];
const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL'];

const categoryList = ref([]);
const loading = ref(true);
const isSubmitting = ref(false);
const formRef = ref();

const product = reactive({
    name: '',
    description: '',
    stocks: 0,
    price: 0,
    category: null,
    colors: []
});

// --- Data Fetching & Side Effects ---
onMounted(async () => {
    loading.value = true;
    try {
        // Chạy song song cả hai API để tăng tốc độ tải trang
        await Promise.all([
            fetchCategories(),
            fetchProductToUpdate(productId.value)
        ]);
    } catch (error) {
        message.error("An error occurred while loading page data.");
    } finally {
        loading.value = false;
    }
});

const fetchCategories = async () => {
    try {
        const res = await categoryServices.getCategories();
        categoryList.value = res.data;
    } catch (error) {
        console.error("Failed to fetch categories:", error);
    }
};

const fetchProductToUpdate = async (id) => {
    try {
        const res = await productServices.getDetails(id);
        const productData = res.data;
        if (productData) {
            // Điền dữ liệu vào form state
            product.name = productData.name;
            product.description = productData.description;
            product.price = productData.price;
            product.category = productData.category;
            product.stocks = productData.stocks;
            // Chuẩn bị `fileList` cho Ant Design Upload từ `images`
            product.colors = productData.colors.map(color => ({
                ...color,
                fileList: color.images.map((imgUrl, index) => ({
                    uid: `${color.name}-${index}`,
                    name: `image-${index}.png`,
                    status: 'done',
                    url: imgUrl,
                }))
            }));
        } else {
            message.error("Product not found!");
            router.push('/manage/product');
        }
    } catch (error) {
        console.error("Failed to fetch product details:", error);
    }
};

// Tự động tính lại tổng số lượng tồn kho khi các biến thể thay đổi
watch(() => product.colors, (newColors) => {
    product.stocks = newColors.reduce((total, color) => {
        return total + color.sizes.reduce((colorTotal, size) => colorTotal + (size.quantity || 0), 0);
    }, 0);
}, { deep: true });

// --- Dynamic Form Functions ---
const addColor = () => {
    product.colors.push({ name: '', images: [], fileList: [], sizes: [{ name: '', quantity: 0 }] });
};
const removeColor = (colorIndex) => {
    product.colors.splice(colorIndex, 1);
};
const addSize = (colorIndex) => {
    product.colors[colorIndex].sizes.push({ name: '', quantity: 0 });
};
const removeSize = (colorIndex, sizeIndex) => {
    product.colors[colorIndex].sizes.splice(sizeIndex, 1);
};

// --- Image Upload & Preview ---
const previewVisible = ref(false);
const previewImage = ref('');
const previewTitle = ref('');

const handleCancel = () => {
    previewVisible.value = false;
};
const handlePreview = async (file) => {
    previewImage.value = file.url || file.preview;
    previewVisible.value = true;
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
};

const handleImageUpload = async (colorIndex, { file, onSuccess, onError }) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'product_images'); // THAY THẾ BẰNG UPLOAD PRESET CỦA BẠN

    try {
        const response = await fetch('https://api.cloudinary.com/v1_1/dzguzxt6u/image/upload', { // THAY THẾ BẰNG CLOUD NAME CỦA BẠN
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        if (data.secure_url) {
            // Thêm URL mới vào mảng images
            product.colors[colorIndex].images.push(data.secure_url);
            onSuccess(data, file);
        } else {
            throw new Error('Upload failed');
        }
    } catch (error) {
        onError(error);
    }
};

// --- Form Submission ---
const handleFormSubmit = async (values) => {
    isSubmitting.value = true;
    try {
        const payload = {
            ...values,
            stocks: product.stocks, // Lấy tổng số lượng đã được tính toán
            colors: values.colors.map(color => ({
                name: color.name,
                images: color.fileList.map(f => f.url || f.response.secure_url), // Lấy URL từ các file đã upload
                sizes: color.sizes
            }))
        };

        await productServices.updateProduct(productId.value, payload);
        message.success("Product updated successfully!");
        router.push('/manage/product');
    } catch (error) {
        console.error("Failed to update product:", error);
        message.error(error.response?.data?.message || "An error occurred.");
    } finally {
        isSubmitting.value = false;
    }
};
</script>

<style scoped>
.mb-5 {
    margin-bottom: 20px;
}

.my-5 {
    margin-top: 20px;
    margin-bottom: 20px;
}

.variant-card {
    background-color: #fafafa;
}

.text-center {
    text-align: center;
}
</style>