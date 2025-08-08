const Order = require("../models/orderModel");

// Create order
const createOrder = async (req, res) => {
  try {
    const { orderItems, userInformation, total, status, isCancelled } =
      req.body;
    if (!orderItems || !userInformation || !total) {
      return res
        .status(400)
        .json({ status: "Error", message: "Missing required fields" });
    }
    const order = await Order.create({
      orderItems,
      userInformation,
      total,
      status,
      isCancelled,
    });
    return res.status(201).json({ status: "Ok", data: order });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Get all orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    return res.status(200).json({ status: "Ok", data: orders });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Get order by id
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(400)
        .json({ status: "Error", message: "Order not found" });
    }
    return res.status(200).json({ status: "Ok", data: order });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Update order
const updateOrder = async (req, res) => {
  try {
    const { orderItems, userInformation, total, status, isCancelled } =
      req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderItems, userInformation, total, status, isCancelled },
      { new: true }
    );
    if (!order) {
      return res
        .status(404)
        .json({ status: "Error", message: "Order not found" });
    }
    return res.status(200).json({ status: "Ok", data: order });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

// Delete order
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ status: "Error", message: "Order not found" });
    }
    return res
      .status(200)
      .json({ status: "Ok", message: "Order deleted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ status: "Error", message: "Internal Server Error" });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
