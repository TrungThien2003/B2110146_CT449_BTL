const userRouter = require("./userRoute");
const productRouter = require("./productRoute");
const categoryRouter = require("./categoryRoute");
const cartRouter = require("./cartRoute");
const orderRouter = require("./orderRoute");
const commentRouter = require("./commentRoute");
const paymentRouter = require("./paymentRoute");
const routes = (app) => {
  app.use("/users", userRouter);
  app.use("/products", productRouter);
  app.use("/categories", categoryRouter);
  app.use("/cart", cartRouter);
  app.use("/order", orderRouter);
  app.use("/comment", commentRouter);
  app.use("/payment", paymentRouter);
};

module.exports = routes;
