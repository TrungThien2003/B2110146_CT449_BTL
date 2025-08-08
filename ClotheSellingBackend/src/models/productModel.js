const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: false },
  age: { type: String, required: false },
  gender: { type: String, required: false },
  stocks: { type: Number, reqiured: true },
  brand: { type: String, required: false },
  sold: { type: Number, default: 0, required: false },
  rating: { type: Number, default: 0, required: false },
  votes: { type: Number, default: 0, required: true },
  category: { type: mongoose.Types.ObjectId, ref: "Category", required: true },
  colors: [
    {
      name: { type: String, required: true },
      images: { type: Array, required: true },
      sizes: [
        {
          name: { type: String, required: true },
          quantity: { type: Number, required: true },
        },
      ],
    },
  ],
  __v: { type: Number, default: 0 },
});
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
