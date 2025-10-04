import Product from "../models/Product.model.js";
import Category from "../models/Category.model.js";
import Subcategory from "../models/Subcategory.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

// Helper function to ensure image URLs are complete
const transformImageUrls = (product, baseUrl) => {
  if (product.images && Array.isArray(product.images)) {
    product.images = product.images.map(img => {
      if (img.startsWith('http://') || img.startsWith('https://')) {
        return img; // Already a full URL
      }
      // Convert relative path to full URL
      const fullUrl = img.startsWith('/') ? `${baseUrl}${img}` : `${baseUrl}/uploads/products/${img}`;
      return fullUrl;
    });
  }
  return product;
};

export const createProduct = async (req, res, next) => {
  try {
    const { categoryId, subcategoryId, title, description, price } = req.body;
    if (!categoryId || !subcategoryId || !title || !description || price == null)
      return next(new ErrorResponse("Missing required fields", 400));
    const [category, subcategory] = await Promise.all([
      Category.findById(categoryId),
      Subcategory.findById(subcategoryId),
    ]);
    if (!category) return next(new ErrorResponse("Category not found", 404));
    if (!subcategory || String(subcategory.categoryId) !== String(categoryId))
      return next(new ErrorResponse("Subcategory invalid for category", 400));
    
    // Build images array with full URLs from uploaded files
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const images = Array.isArray(req.files)
      ? req.files.map((f) => `/uploads/products/${f.filename}`)
      : [];
    
    const product = await Product.create({ categoryId, subcategoryId, title, description, price, images });
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({})
      .populate("categoryId", "age subcategories")
      .populate("subcategoryId", "name categoryId")
      .sort({ createdAt: -1 });
    
    // Transform image URLs to full URLs
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const transformedProducts = products.map(product => 
      transformImageUrls(product.toObject(), baseUrl)
    );
    
    res.json({ success: true, data: transformedProducts });
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id)
      .populate("categoryId", "age subcategories")
      .populate("subcategoryId", "name categoryId");
    if (!product) return next(new ErrorResponse("Product not found", 404));
    
    // Transform image URLs to full URLs
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const transformedProduct = transformImageUrls(product.toObject(), baseUrl);
    
    res.json({ success: true, data: transformedProduct });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    
    // Handle image updates
    if (req.files || req.body.existingImages) {
      const newImages = [];
      const existingImages = [];
      
      // Add new uploaded images
      if (Array.isArray(req.files) && req.files.length > 0) {
        newImages.push(...req.files.map((f) => `${baseUrl}/uploads/products/${f.filename}`));
        console.log('New images uploaded:', newImages);
      }
      
      // Add existing images that should be kept
      if (req.body.existingImages) {
        const existingImagesArray = Array.isArray(req.body.existingImages) 
          ? req.body.existingImages 
          : [req.body.existingImages];
        existingImages.push(...existingImagesArray);
        console.log('Existing images to keep:', existingImages);
      }
      
      // Combine new and existing images
      updates.images = [...existingImages, ...newImages];
      console.log('Final images array:', updates.images);
    }
    
    const updated = await Product.findByIdAndUpdate(id, updates, { new: true })
      .populate("categoryId", "age subcategories")
      .populate("subcategoryId", "name categoryId");
    if (!updated) return next(new ErrorResponse("Product not found", 404));
    
    // Transform image URLs to full URLs
    const transformedProduct = transformImageUrls(updated.toObject(), baseUrl);
    
    res.json({ success: true, data: transformedProduct });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return next(new ErrorResponse("Product not found", 404));
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};

