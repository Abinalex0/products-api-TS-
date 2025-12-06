import mongoose, { Document, Schema } from "mongoose";

export interface IProduct extends Document{
    name : string;
    price : number;
    stock : number;
    category? : string
}

const ProductSchema = new Schema({
    name:{type:String,required:true},
    price:{type:Number, required:true},
    stock:{type:Number, required:true},
    category:{type:String}
})

export const Product = mongoose.model<IProduct>("Product", ProductSchema)