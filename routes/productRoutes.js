const express = require("express");

const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");


// CREATE PRODUCT
router.post(
  "/",
  protect,
  authorize("admin"),
  createProduct
);


// GET ALL PRODUCTS
router.get("/", getProducts);


// GET SINGLE PRODUCT
router.get("/:id", getSingleProduct);


// UPDATE PRODUCT
router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateProduct
);


// DELETE PRODUCT
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteProduct
);

module.exports = router;