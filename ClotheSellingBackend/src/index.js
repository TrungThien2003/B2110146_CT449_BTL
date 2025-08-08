const express = require("express");
var cookieParser = require("cookie-parser");

const dotenv = require("dotenv");
const routes = require("./routes");
const { mongoose, mongo } = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const corsOptions = {
  origin: "http://localhost:5173", // Cho phép yêu cầu từ địa chỉ này
  optionsSuccessStatus: 200,
  credentials: true,
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = 3000;
routes(app);

try {
  mongoose
    .connect(
      "mongodb+srv://thienb2110146:1234@cluster0.zb1yuvk.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster0"
    )
    .then(() => {
      console.log("Successfully connected to MongoDB");
    });
} catch (error) {
  console.log("error", error);
}
app.listen(port, () => console.log(`Listen on port ${port}`));
