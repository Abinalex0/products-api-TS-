import { Router } from "express";
import { ProductController } from "../controllers/productControllers";

const router = Router();
const controller = new ProductController();

router.post("/", (req, res) => controller.createProduct(req, res));
router.get("/", (req, res) => controller.getAllProducts(req, res));
router.get("/:id", (req, res) => controller.getProductById(req, res));
router.put("/:id", (req, res) => controller.updateProduct(req, res));
router.delete("/:id", (req, res) => controller.deleteProduct(req, res));

export default router;
