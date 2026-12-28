import express from "express";
import {placeOrder,listOrders} from "../controllers/orderController.js";
const orderRouter=express.Router();
orderRouter.post("/place",placeOrder);
orderRouter.get("/list",listOrders);
export default orderRouter;
