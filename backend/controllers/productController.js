import { sql } from "../config/db.js";
const getAllProducts = async (req, res) => {
    try {
        const products = await sql`SELECT * FROM products
        ORDER BY created_at DESC`;
        res.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
const createProduct = async (req, res) => {
    const { name, image, price } = req.body;
    if(!name || !image || !price){
        return  res.status(400).json({ error: "Name, image, and price are required" });
    }
    try {
        const [newProduct] = await sql`
            INSERT INTO products (name, image, price)
            VALUES (${name}, ${image}, ${price})
            RETURNING *
        `;
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
const updateProduct = async (req, res) => {
    const {id}=req.params;
    const {name,image,price}=req.body;
    try{
        const [updatedProduct]=await sql`
            UPDATE products
            SET name=${name}, image=${image}, price=${price}
            WHERE id=${id}
            RETURNING *
        `;
        if(!updatedProduct){
            return res.status(404).json({error:"Product not found"});
        }
        res.json(updatedProduct);
    }
    catch(error){
        console.error("Error updating product:",error);
        res.status(500).json({error:"Internal Server Error"});
    }
};
const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await sql`
            DELETE FROM products
            WHERE id = ${id}
            RETURNING *
        `;
        if (!result) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
const getProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const [product] = await sql`SELECT * FROM products WHERE id = ${id}`;
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.json(product);
    } catch (error) {
        console.error("Error fetching product:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getProduct,
};
