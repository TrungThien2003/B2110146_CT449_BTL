const Product = require("../models/productModel");
const Category = require("../models/categoryModel");

const createProduct = async (req, res) => {
  try {
    const { name, price, description, stocks, category, colors } = body;
    const objProduct = await Product.findOne({ name: name });
    if (objProduct) {
      return {
        status: "Error",
        message: "The name of product is already existed",
      };
    }

    const createdProduct = await Product.create({
      name,
      price,
      description,
      stocks,
      category,
      colors,
    });

    return {
      status: "Ok",
      message: "Created Product Successfully",
      data: createdProduct,
    };
  } catch (ex) {
    throw ex;
  }
};

const updateProduct = async (id, data) => {
  try {
    const product = await Product.findByIdAndUpdate({ _id: id }, data);
    if (product == null) {
      return {
        status: "Error",
        message: "Update Fail",
      };
    } else {
      return {
        status: "Ok",
        message: "Update Successfully",
        data: product,
      };
    }
  } catch (ex) {
    throw ex;
  }
};

const getAllProduct = async (limit, page, name, category, price) => {
  try {
    const query = {};

    if (name) {
      query.name = { $regex: `.*${name}.*`, $options: "i" };
    }
    let ids = [];
    if (Array.isArray(category)) {
      category.forEach((item) => {
        ids.push(item._id);
      });
      query.category = { $in: ids };
    } else if (category && !Array.isArray(category)) {
      query.category = category;
    }
    console.log("query category", query);
    if (price && Array.isArray(price) && price.length === 2) {
      const minPrice = Math.min(parseFloat(price[0]), parseFloat(price[1]));
      const maxPrice = Math.max(parseFloat(price[0]), parseFloat(price[1]));

      query.price = { $gte: minPrice, $lte: maxPrice };
    }

    console.log("query", query);
    const count = await Product.countDocuments(query);
    const product = await Product.find(query)
      .limit(limit)
      .skip(limit * page);
    console.log("product", product);
    resolve({
      status: "Ok",
      data: product,
      currentPage: Number(page) + 1,
      totalPage: Math.ceil(count / limit),
      length: count,
    });
  } catch (ex) {
    throw ex;
  }
};

module.exports = { createProduct, updateProduct, getAllProduct };
