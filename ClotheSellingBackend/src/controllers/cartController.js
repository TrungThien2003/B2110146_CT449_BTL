const Cart = require("../models/cartModel");
const mongoose = require("mongoose");
//Post: Tao gio hang bang user id
const createCart = async (req, res) => {
  const { userId } = req.body;
  console.log("req.body get cart", req.body);
  if (userId == null) {
    return res.status(400).json({
      status: "Error",
      message: "UserId is required",
    });
  }

  const cart = await Cart.create({ userId: userId });

  return res.status(200).json(cart);
};

// Get: Lay gio hang theo user id
// /cart/:id
const getCart = async (req, res) => {
  try {
    const id = req.params.id;
    console.log("re.body", typeof id, id);
    console.log("dung la format", mongoose.Types.ObjectId.isValid(id));
    if (id === null) {
      return res.status(400).json({
        status: "Error",
        message: "The id is required",
      });
    }
    const cart = await Cart.findOne({ userId: id });
    if (cart) {
      return res.status(200).json({
        message: "Get cart successfully",
        data: cart,
      });
    } else {
      return res.status(400).json({
        message: "Get cart failed",
      });
    }
  } catch (err) {
    console.log("err", err);
    return res.status(500).json({
      message: "Loi server",
      erroree: err,
    });
  }
};

//put /cart/add/:id
// them moi san pham

//Delete /cart/delete/:userId
// Xoa san pham

const updateCart = async (req, res) => {
  try {
    const { userId, items } = req.body;
    console.log("userId, items", userId, items);
    console.log("uesr id de update, items", userId, items);
    const cart = await Cart.findOneAndUpdate(
      { userId: userId },
      { products: items }
    );
    if (cart) {
      return res.status(200).json({
        message: "Update successfully",
        data: cart,
      });
    } else {
      return res.status(400).json({
        message: "Update failed",
      });
    }
  } catch (er) {
    res.status(500).json(er);
  }
};

module.exports = { createCart, getCart, updateCart };
