import Category from "../models/Category.model.js";
import Subcategory from "../models/Subcategory.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const createCategory = async (req, res, next) => {
  try {
    const { age } = req.body;
    if (!age) return next(new ErrorResponse("age is required", 400));
    const category = await Category.create({ age
      , subcategories: [{ name: "Books" }, { name: "Toys" }]
     });
    // const createdSubs = await Subcategory.insertMany([
    //   { categoryId: category._id, name: "Books" },
    //   { categoryId: category._id, name: "Toys" },
    // ]);
    res.status(201).json({ success: true, data: { category,
      //  subcategories: createdSubs 
      } });
  } catch (err) {
    if (err.code === 11000) return next(new ErrorResponse("Category already exists", 409));
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const { _id, age, subId, categoryId: subCategoryId, name: subName } = req.query;

    const filter = {};
    if (_id) {
      filter._id = _id;
    }
    if (age) {
      // Normalize param to lowercase to match stored values like "0-2 years"
      // and allow callers to pass "0-2 Years" or similar
      filter.age = new RegExp(`^${String(age).trim().toLowerCase()}$`, "i");
    }

    const categories = await Category.find(filter).sort({ age: 1 });

    const subFilter = {};
    if (subId) {
      subFilter._id = subId;
    }
    if (subCategoryId) {
      subFilter.categoryId = subCategoryId;
    }
    if (subName) {
      subFilter.name = new RegExp(`^${String(subName).trim()}$`, "i");
    }

    const subcategories = await Subcategory.find(subFilter).select("name categoryId");
    res.json({ success: true, data: { categories, subcategories } });
  } catch (err) {
    next(err);
  }
};

