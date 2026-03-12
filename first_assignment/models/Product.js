import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      minlength: [3, "Name must be at least 3 characters"]
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: [0, "Price cannot be negative"]
    },

    category: {
      type: String,
      required: true
    },

    stock: {
      type: Number,
      required: true,
      min: [0, "Stock cannot be negative"]
    },

    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true 
  }
);

export const Product = mongoose.model("Product", productSchema);
