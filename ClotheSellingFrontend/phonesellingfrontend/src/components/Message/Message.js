// src/utils/message.js

// Import 'message' từ 'ant-design-vue' thay vì 'antd'
import { message } from "ant-design-vue";

const success = (mess = "Thành công") => {
  message.success(mess);
};

const error = (mess = "Lỗi") => {
  message.error(mess);
};

const warning = (mess = "Cảnh báo") => {
  message.warning(mess);
};

export { success, error, warning };
