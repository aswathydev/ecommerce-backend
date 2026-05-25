const tf = require("@tensorflow/tfjs-node");

const Order = require("../models/order");
const Product = require("../models/product");

exports.getRecommendations = async (
  req,
  res
) => {

  try {

    // GET ALL ORDERS
    const orders = await Order.find();

    // PREPARE TRAINING DATA
    const xs = [];
    const ys = [];

    orders.forEach((order) => {

      order.products.forEach((item) => {

        xs.push([
          Number(order.user.toString().slice(-4)),
          Number(item.product.toString().slice(-4))
        ]);

        ys.push([
          item.quantity
        ]);
      });
    });

    if (xs.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No order data available for training"
      });
    }

    // TENSORS
    const inputTensor = tf.tensor2d(xs);

    const outputTensor = tf.tensor2d(ys);

    // MODEL
    const model = tf.sequential();

    model.add(
      tf.layers.dense({
        inputShape: [2],
        units: 10,
        activation: "relu"
      })
    );

    model.add(
      tf.layers.dense({
        units: 1
      })
    );

    // COMPILE
    model.compile({
      optimizer: "adam",
      loss: "meanSquaredError"
    });

    // TRAIN
    await model.fit(
      inputTensor,
      outputTensor,
      {
        epochs: 20
      }
    );

    // CURRENT USER
    const userId = Number(
      req.user._id.toString().slice(-4)
    );

    // ALL PRODUCTS
    const products = await Product.find();

    const predictions = [];

    for (const product of products) {

      const productId = Number(
        product._id.toString().slice(-4)
      );

      const predictionTensor =
        model.predict(
          tf.tensor2d([
            [userId, productId]
          ])
        );

      const score =
        predictionTensor.dataSync()[0];

      predictions.push({
        product,
        score
      });
    }

    // SORT BEST PRODUCTS
    predictions.sort(
      (a, b) => b.score - a.score
    );

    // TOP 5
    const recommendedProducts =
      predictions
        .slice(0, 5)
        .map((p) => p.product);

    res.status(200).json({
      success: true,
      recommendations:
        recommendedProducts
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};