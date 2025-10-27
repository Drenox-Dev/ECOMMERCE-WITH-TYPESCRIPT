import { Router } from "express";
import CartController from "../controllers/cart.controller.ts";
import { protect } from "../middleware/authMiddleware.ts";
// import { adminOnly } from "../middleware/authMiddleware.ts";

const cartRouter = Router();

cartRouter.post("/", protect, CartController.addProductToCart);
cartRouter.get("/", protect, CartController.getCart)
cartRouter.post("/decreaseQuantity", protect, CartController.decreaseProductQuantity)
cartRouter.post("/increaseQuantity", protect, CartController.increaseProductQuantity)
cartRouter.delete("/removeProduct/:productId", protect, CartController.removeProductFromCart)
cartRouter.delete("/clear", protect, CartController.clearCart)
cartRouter.delete("/getCartSummary", protect, CartController.getCartSummary)
export default cartRouter;
