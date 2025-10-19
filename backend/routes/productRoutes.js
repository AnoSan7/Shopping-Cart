import { Router } from "express";

import {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getProduct,
} from "../controllers/productController.js";

const router = Router();

router.get("/", getAllProducts);
router.post("/", createProduct);
router.get("/:id", getProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

router.get("/test", (req, res) => {
    res.send("Test route");
});

export default router;
