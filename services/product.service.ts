import { deleteProduct } from "../controllers/product.controller.js";
import { categoryModel } from "../db/models/category.model.js";
import { productModel } from "../db/models/product.model.js";

interface addProduct{
    name : string ,
    description : string,
    price:number,
    stock:number,
    brand:string,
    image:string,
    category : any
}

interface updateProduct{
    name ?: string ,
    description ?: string,
    price?:number,
    stock?:number,
    brand?:string,
    image?:string,
    category ?: any
}

export class productService {
    constructor(){}

    async addProduct(data : addProduct){
        return await productModel.insertOne(data);
    }

    async getProducts(){
        return await productModel.find();
    }

    async deleteProduct(productId : string){
        const product = await productModel.findById({_id : productId});

        if(!product){
            throw new Error("Not Found");
        }

        return await productModel.deleteOne({_id : productId});
    }

    async updateProduct(productId : string , data : updateProduct){
        const product = await productModel.findById({_id : productId});

        if(!product){
            throw new Error("Not Found");
        }

        return
    }

    async createCategory(data : any){
        return await categoryModel.insertOne(data);
    }
}