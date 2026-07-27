import { Router } from "express";
import { addProduct, deleteProduct, getProducts, updateProduct } from "../controllers/product.controller.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const productRoute = Router() ;

productRoute.get('/' , getProducts);
productRoute.post('/create' , authMiddleware("ADMIN") ,addProduct);
productRoute.patch('/update/:id' , authMiddleware("ADMIN") , updateProduct);
productRoute.delete('/delete/:id' , authMiddleware("ADMIN") , deleteProduct);

export default productRoute ;