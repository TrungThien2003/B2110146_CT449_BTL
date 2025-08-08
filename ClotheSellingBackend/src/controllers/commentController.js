const Comment = require("../models/commentModel");
const Product = require("../models/productModel");
const User = require("../models/userModel");

const getComments = async (req, res) => {
  try {
    const { productId, userId, rating } = req.query;
    const query = {};

    if (productId) {
      query.productId = productId;
    }
    if (userId) {
      query.userId = userId;
    }
    if (rating) {
      query.rating = rating;
    }

    const rates = [];
    for (let i = 1; i <= 5; i++) {
      // Đếm số lượng bình luận có rating tương ứng cho productId
      const count = await Comment.countDocuments({
        productId: productId,
        rating: i,
      });
      rates.push(count);
    }

    const data = await Comment.find(query).sort({
      createdAt: -1,
    });

    const dataWithNames = await Promise.all(
      data.map(async (item) => {
        const user = await User.findById(item.userId);
        return {
          ...item.toObject(),
          name: user?.name ? user.name : user.email,
        };
      })
    );

    return res.status(200).json({
      status: "Ok",
      data: dataWithNames,
      rates: rates,
    });
  } catch (err) {
    console.log("Fetching comment error: ", err);
    return res.status(500).json({
      error: err,
    });
  }
};

//
const createComment = async (req, res) => {
  try {
    let { productId, userId, content, rating, images, toId } = req.body;
    if (toId === "") toId = null;

    if (!productId || !userId || !content) {
      return res.status(400).json({
        message: "Vui lòng điền đầy đủ các trường cần thiết",
      });
    }

    // Nếu có rating, kiểm tra order thành công và đã đánh giá chưa
    if (rating) {
      // Kiểm tra user đã mua sản phẩm này chưa (order thành công)
      const hasOrdered = await Order.findOne({
        "userInformation.userId": userId,
        status: true,
        "orderItems.productId": productId,
      });

      if (!hasOrdered) {
        return res.status(403).json({
          message: "Bạn cần mua sản phẩm này thành công mới được đánh giá!",
        });
      }

      // Kiểm tra đã đánh giá chưa
      const isCommented = await Comment.findOne({
        userId: userId,
        productId: productId,
        rating: { $exists: true, $ne: null },
      });

      if (isCommented) {
        return res.status(409).json({
          message: "Bạn đã đánh giá sản phẩm này rồi!",
        });
      }
    }

    // Nếu không có rating, cho phép bình luận nhiều lần
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(400).json({
        message: "Sản phẩm bạn đang comment hiện đã không còn",
      });
    }

    const data = await Comment.create({
      productId,
      userId,
      content,
      rating,
      images,
      toId,
    });

    // Nếu có rating thì cập nhật lại rating trung bình và votes cho sản phẩm
    if (rating) {
      product.rating =
        (product.rating * product.votes + rating) / (product.votes + 1);
      product.votes = product.votes + 1;
      await product.save();
    }

    return res.status(201).json({
      message: "Tạo mới một bình luận thành công",
      data: data,
      product: product,
    });
  } catch (err) {
    console.log("Creating comment error: ", err);
    return res.status(500).json({
      message: "Error",
      error: err,
    });
  }
};
module.exports = { getComments, createComment };
