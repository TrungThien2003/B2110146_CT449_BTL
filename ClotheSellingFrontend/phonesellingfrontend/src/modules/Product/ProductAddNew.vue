<template>
    <div>
        <DashboardHeading title="New Product" desc="Add a new product with all its variants" />

        <a-form ref="formRef" :model="product" layout="vertical" @finish="handleFormSubmit" autocomplete="off">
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
                        <a-form-item label="Initial Stock" name="stocks"
                            :rules="[{ required: true, message: 'Please enter the stock quantity!' }]">
                            <a-input-number v-model:value="product.stocks" style="width: 100%" :min="0" />
                        </a-form-item>
                    </a-col>
                </a-row>
                <a-form-item label="Description" name="description">
                    <a-textarea v-model:value="product.description" :rows="4" placeholder="Enter product description" />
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
                    <div v-for="(size, sizeIndex) in color.sizes" :key="sizeIndex" class="flex items-center gap-4 mb-3">
                        <a-form-item :name="['colors', colorIndex, 'sizes', sizeIndex, 'name']"
                            :rules="[{ required: true, message: 'Size is required!' }]" no-style>
                            <a-select v-model:value="size.name" placeholder="Size" style="width: 120px">
                                <a-select-option v-for="s in sizeOptions" :key="s" :value="s">{{ s }}</a-select-option>
                            </a-select>
                        </a-form-item>
                        <a-form-item :name="['colors', colorIndex, 'sizes', sizeIndex, 'quantity']"
                            :rules="[{ required: true, message: 'Qty is required!' }]" no-style>
                            <a-input-number v-model:value="size.quantity" placeholder="Quantity" :min="0" />
                        </a-form-item>
                        <MinusCircleOutlined @click="removeSize(colorIndex, sizeIndex)" v-if="color.sizes.length > 1" />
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
                    Create Product
                </a-button>
            </a-form-item>
        </a-form>

        <a-modal :visible="previewVisible" :title="previewTitle" :footer="null" @cancel="handleCancel">
            <img alt="example" style="width: 100%" :src="previewImage" />
        </a-modal>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import {
    Form as AForm, FormItem as AFormItem, Input as AInput, Textarea as ATextarea, Select as ASelect, SelectOption as ASelectOption,
    Button as AButton, InputNumber as AInputNumber, Row as ARow, Col as ACol, Card as ACard, Space as ASpace, Divider as ADivider,
    Upload as AUpload, Modal as AModal, message
} from 'ant-design-vue';
import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons-vue';

import DashboardHeading from '../../layouts/dashboard/DashboardHeading.vue';
import productServices from '../../services/productServices';
import categoryServices from '../../services/categoryServices';

// --- Options and State ---
const colorOptions = ['Green', 'Yellow', 'Blue', 'Black', 'Gray', 'White', 'Red', 'Pink'];
const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL'];

const categoryList = ref([]);
const isSubmitting = ref(false);
const formRef = ref();

// Sử dụng reactive cho state của form, đây là nguồn dữ liệu duy nhất
const product = reactive({
    name: '',
    description: '',
    stocks: 0,
    price: 0,
    category: null,
    colors: [
        {
            name: '',
            images: [],
            fileList: [], // Dùng để quản lý UI của AUpload
            sizes: [{ name: '', quantity: 0 }]
        }
    ]
});

// --- Lifecycle Hook ---
onMounted(async () => {
    try {
        const res = await categoryServices.getCategories();
        categoryList.value = res.data;
    } catch (error) {
        message.error("Failed to load categories.");
    }
});

// --- Dynamic Form Functions ---
const addColor = () => {
    product.colors.push({
        name: '',
        images: [],
        fileList: [],
        sizes: [{ name: '', quantity: 0 }]
    });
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

function getBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
    });
}

const handleCancel = () => {
    previewVisible.value = false;
};

const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
        file.preview = await getBase64(file.originFileObj);
    }
    previewImage.value = file.url || file.preview;
    previewVisible.value = true;
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
};

const handleImageUpload = async (colorIndex, { file, onSuccess, onError }) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'YOUR_UPLOAD_PRESET'); // THAY THẾ BẰNG UPLOAD PRESET CỦA BẠN

    try {
        const response = await fetch('https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload', { // THAY THẾ BẰNG CLOUD NAME CỦA BẠN
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        if (data.secure_url) {
            product.colors[colorIndex].images.push(data.secure_url);
            onSuccess(data, file); // Báo cho AUpload biết đã thành công
        } else {
            throw new Error('Upload failed');
        }
    } catch (error) {
        console.error('Image upload error:', error);
        onError(error); // Báo cho AUpload biết đã thất bại
    }
};

// --- Form Submission ---
const handleFormSubmit = async (values) => {
    isSubmitting.value = true;
    try {
        // Tạo payload sạch, loại bỏ các trường không cần thiết như fileList
        const payload = {
            ...values,
            colors: values.colors.map(color => ({
                name: color.name,
                images: color.images,
                sizes: color.sizes
            }))
        };

        await productServices.create(payload);
        message.success("Product created successfully!");
        formRef.value.resetFields();
        // Reset mảng colors về trạng thái ban đầu
        product.colors = [{ name: '', images: [], fileList: [], sizes: [{ name: '', quantity: 0 }] }];
    } catch (error) {
        console.error("Failed to create product:", error);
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