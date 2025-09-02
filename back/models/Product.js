import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prix: { type: String, required: true },
  description: { type: String, default: "" },
  scrapedAt: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", productSchema);

export default Product;
