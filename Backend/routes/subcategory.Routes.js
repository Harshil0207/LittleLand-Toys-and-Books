import { Router } from "express";
import { 
  getSubcategoriesByCategory, 
  createSubcategory, 
  updateSubcategory, 
  deleteSubcategory 
} from "../controllers/subcategory.Controller.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = Router();

// Public routes
router.get("/:categoryId", getSubcategoriesByCategory);

// Protected routes (admin only)
router.post("/", protect, createSubcategory);
router.put("/:id", protect, updateSubcategory);
router.delete("/:id", protect, deleteSubcategory);

export default router;
