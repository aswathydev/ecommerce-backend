const Product = require("../models/product");


// CREATE PRODUCT
exports.createProduct = async (req, res) => {

  try {

    const {
      name,
      category,
      price
    } = req.body;

    if (!name || !category || !price) {
      return res.status(400).json({
        success: false,
        message: "All required fields are required"
      });
    }

    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL PRODUCTS WITH SEARCH/FILTER/SORT
exports.getProducts = async (req, res) => {

  try {

    const {
      search,
      category,
      minPrice,
      maxPrice,
      sort
    } = req.query;

    let query = {};

    // SEARCH
    if (search) {
      query.name = {
        $regex: search,
        $options: "i"
      };
    }

    // CATEGORY FILTER
    if (category) {
      query.category = category;
    }

    // PRICE FILTER
    if (minPrice || maxPrice) {

      query.price = {};

      if (minPrice) {
        query.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        query.price.$lte = Number(maxPrice);
      }
    }

    let products = Product.find(query);

    // SORT
    if (sort) {

      const sortOrder = sort === "asc" ? 1 : -1;

      products = products.sort({
        price: sortOrder
      });
    }

    const result = await products;

    res.status(200).json({
      success: true,
      count: result.length,
      products: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE PRODUCT
exports.getSingleProduct = async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      product
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {

  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      updatedProduct
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {

  try {

    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};