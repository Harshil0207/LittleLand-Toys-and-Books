import { Router } from "express";
import { createCategory, getCategories } from "../controllers/category.Controller.js";
import { getSubcategoriesByCategory } from "../controllers/subcategory.Controller.js";

const router = Router();

router.post("/", createCategory);
router.get("/", getCategories);
router.get("/:categoryId/subcategories", getSubcategoriesByCategory);

export default router;


