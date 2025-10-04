import Subcategory from "../models/Subcategory.model.js";
import Category from "../models/Category.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const getSubcategoriesByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    if (!categoryId) return next(new ErrorResponse("categoryId required", 400));
    const subcategories = await Subcategory.find({ categoryId }).sort({ name: 1 });
    res.json({ success: true, data: subcategories });
  } catch (err) {
    next(err);
  }
};

export const createSubcategory = async (req, res, next) => {
  try {
    const { categoryId, name } = req.body;
    if (!categoryId || !name) return next(new ErrorResponse("categoryId and name required", 400));
    
    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) return next(new ErrorResponse("Category not found", 404));
    
    const subcategory = await Subcategory.create({ categoryId, name });
    res.status(201).json({ success: true, data: subcategory });
  } catch (err) {
    if (err.code === 11000) return next(new ErrorResponse("Subcategory already exists for this category", 409));
    next(err);
  }
};

export const updateSubcategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    if (!name) return next(new ErrorResponse("name required", 400));
    
    const subcategory = await Subcategory.findByIdAndUpdate(id, { name }, { new: true });
    if (!subcategory) return next(new ErrorResponse("Subcategory not found", 404));
    
    res.json({ success: true, data: subcategory });
  } catch (err) {
    next(err);
  }
};

export const deleteSubcategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const subcategory = await Subcategory.findByIdAndDelete(id);
    if (!subcategory) return next(new ErrorResponse("Subcategory not found", 404));
    
    res.json({ success: true, message: "Subcategory deleted" });
  } catch (err) {
    next(err);
  }
};
