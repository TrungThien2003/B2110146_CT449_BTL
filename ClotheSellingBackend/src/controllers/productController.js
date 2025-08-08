const { get } = require("mongoose");
const productServices = require("../services/productService");

const createProduct = async (req, res) => {
  const {
    name,
    price,
    description,
    stocks,
    sold,
    rating,
    votes,
    category,
    colors, // mau, hinh anh, so luong
  } = req.body;

  if (
    !name ||
    !price ||
    !description ||
    !stocks ||
    !category ||
    colors.length == 0
  ) {
    return res.status(400).json({
      status: "Error",
      message: "Invalid Input",
    });
  }
  try {
    const response = await productServices.createProduct(req.body);
    if (response.status === "Ok") {
      return res.staus(200).json(response);
    }
    return res.status(400).json(response);
  } catch (error) {
    return res.status(500).json({
      status: "Error",
      message: "Internal Server Error",
    });
  }
};

const updateProduct = async (req, res) => {
  const id = req.params.id;
  if (id == null) {
    return res.status(200).json({
      status: "Error",
      message: "The id is required",
    });
  }

  try {
    const response = await productServices.updateProduct(id, req.body);
    if (response.status === "Ok") {
      return res.status(200).json(response);
    }
    return res.status(400).json(response);
  } catch (error) {
    return res.status(500).json({
      message: "The Internal Server Error",
    });
  }
};

const getDetailsProduct = async (req, res) => {
  const id = req.params.id;
  if (id == null) {
    return res.status(401).json({
      status: "Error",
      message: "The id is required",
    });
  } else {
    try {
      const response = await productServices.getDetails(id);
      if (response.status === "Ok") {
        return res.status(200).json(response);
      }
      return res.status(400).json(response);
    } catch (error) {
      return res.staus(500).json({ message: "Internal Server Error" });
    }
  }
};

const getAllProduct = async (req, res) => {
  try {
    const {
      limit = 10,
      page = 0,
      sort,
      name = "",
      category,
      price,
    } = req.query;
    const response = await productServices.getAllProduct(
      Number(limit),
      Number(page),
      sort,
      name,
      category,
      price
    );

    if (response.status === "Ok") {
      return res.status(200).json(response);
    }
    return res.status(400).json(response);
  } catch (ex) {
    return res.status(500).json({
      status: "Error",
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createProduct,
  updateProduct,
  getDetailsProduct,
  getAllProduct,
};
