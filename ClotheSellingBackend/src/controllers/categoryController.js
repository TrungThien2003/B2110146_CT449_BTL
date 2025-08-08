const Category = require("../models/categoryModel");

// Create category
const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res
        .status(400)
        .json({ status: "Error", message: "Name is required" });
    }
    const category = await Category.create({ name, description });
    return res.status(201).json({ status: "Ok", data: category });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    // 1. Lấy các tham số từ query string (ví dụ: /api/categories?name=Phone&page=1&limit=10)
    const { name, page, limit } = req.query;

    // Thiết lập các giá trị mặc định cho phân trang
    const pageNumber = parseInt(page) || 1;
    const pageSize = parseInt(limit) || 10;
    const skip = (pageNumber - 1) * pageSize;

    // 2. Xây dựng đối tượng điều kiện tìm kiếm (filter)
    const filter = {};
    if (name) {
      // Nếu có param 'name', tạo điều kiện tìm kiếm không phân biệt chữ hoa/thường
      filter.name = { $regex: name, $options: "i" };
    }

    // 3. Thực thi 2 câu query song song để tối ưu hiệu năng
    const [categories, totalCount] = await Promise.all([
      // Query 1: Lấy danh sách categories có áp dụng filter, populate, skip, và limit
      Category.find(filter)
        .populate("parentCategory", "name") // Lấy thêm thông tin của danh mục cha
        .skip(skip)
        .limit(pageSize)
        .sort({ createdAt: -1 }), // Sắp xếp theo ngày tạo mới nhất

      // Query 2: Đếm tổng số lượng document khớp với điều kiện filter
      Category.countDocuments(filter),
    ]);

    // 4. Tính toán tổng số trang
    const totalPages = Math.ceil(totalCount / pageSize);

    // 5. Trả về dữ liệu kèm thông tin phân trang
    return res.status(200).json({
      status: "Ok",
      data: categories,
      pagination: {
        currentPage: pageNumber,
        limit: pageSize,
        totalPages: totalPages,
        totalCount: totalCount,
      },
    });
  } catch (error) {
    console.error("Error getting categories:", error); // Log lỗi để debug
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Get category by id
const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res
        .status(404)
        .json({ status: "Error", message: "Category not found" });
    }
    return res.status(200).json({ status: "Ok", data: category });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Update category
const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true }
    );
    if (!category) {
      return res
        .status(404)
        .json({ status: "Error", message: "Category not found" });
    }
    return res.status(200).json({ status: "Ok", data: category });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Delete category
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res
        .status(404)
        .json({ status: "Error", message: "Category not found" });
    }
    return res
      .status(200)
      .json({ status: "Ok", message: "Category deleted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
