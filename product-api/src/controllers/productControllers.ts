import { Request, Response } from "express";
import { Product } from "../models/models";

export class ProductController {

  public async createProduct(req: Request, res: Response) {
    try {
      const product = await Product.create(req.body);
      return res.status(201).json({message:"Product created successfully..",product});
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  public async getAllProducts(_req: Request, res: Response) {
    const products = await Product.find();
    res.json(products);
  }

  public async getProductById(req: Request, res: Response) {
    const product = await Product.findById(req.params.id);
    product
      ? res.json(product)
      : res.status(404).json({ message: "Product not found" });
  }

  public async updateProduct(req: Request, res: Response) {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    product
      ? res.json(product)
      : res.status(404).json({ message: "Product not found" });
  }

  public async deleteProduct(req: Request, res: Response) {
    const product = await Product.findByIdAndDelete(req.params.id);
    product
      ? res.json({ message: "Product deleted" })
      : res.status(404).json({ message: "Product not found" });
  }
}
