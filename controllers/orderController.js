const Order = require("../models/order");

exports.createOrder = async (req, res) => {

  try {

    const order = await Order.create(req.body);

    res.status(201).json(order);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

exports.getOrders = async (req, res) => {

  try {

    const orders = await Order.find()
      .populate("user")
      .populate("products.product");

    res.status(200).json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

exports.updateOrder = async (req, res) => {

  try {

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true
      }
    );

    res.status(200).json(updatedOrder);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

exports.deleteOrder = async (req, res) => {

  try {

    await Order.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Order deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};