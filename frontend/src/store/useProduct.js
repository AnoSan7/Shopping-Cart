import { create } from "zustand";
import axios from "axios";
import { toast } from "react-hot-toast";

const base_url = import.meta.env.MODE === "development" ? "http://localhost:5000/api/" : "/api/";

export const useProductStore = create((set, get) => ({
    products: [],
    loading: false,
    error: null,
    currentProduct: null,
    formData: {
        name: "",
        price: "",
        image: "",
    },
    setFormData: (formData) => set({ formData }),
    resetForm: () =>
        set({
            formData: {
                name: "",
                price: "",
                image: "",
            },
        }),
    addProduct: async (e) => {
        e.preventDefault();
        set({ loading: true });
        try {
            const { formData } = get();
            await axios.post(`${base_url}products`, formData);
            await get().fetchProducts();
            get().resetForm();
            toast.success("Product added successfully!");
        } catch (error) {
            console.log(error);
            toast.error("Failed to add product.");
        } finally {
            set({ loading: false });
            document.getElementById("add-product-modal").close();
        }
    },
    fetchProducts: async () => {
        set({ loading: true });
        try {
            const response = await axios.get(`${base_url}products`);
            set({ products: response.data });
        } catch (error) {
            if (error.status == 429) {
                set({
                    error: "Too many requests. Please try again later.",
                    products: [],
                });
            } else {
                set({ error: "Failed to fetch products.", products: [] });
            }
        } finally {
            set({ loading: false });
        }
    },
    deleteProduct: async (id) => {
        set({ loading: true });
        try {
            await axios.delete(`${base_url}products/${id}`);
            set((prev) => ({
                products: prev.products.filter((p) => p.id !== id),
            }));
        } catch (error) {
            console.log(error);
            toast.error("Failed to delete product.");
        } finally {
            set({ loading: false });
        }
    },
    fetchProduct: async (id) => {
        set({ loading: true });
        try {
            const response = await axios.get(`${base_url}products/${id}`);
            set({
                currentProduct: response.data,
                formData: response.data,
                error: null,
            });
        } catch (error) {
            console.log(error);
            set({ error: "Failed to fetch product.", currentProduct: null });
            toast.error("Failed to fetch product.");
        } finally {
            set({ loading: false });
        }
    },
    updateProduct: async (id) => {
        set({ loading: true });
        try {
            const { formData } = get();
            const response = await axios.put(`${base_url}products/${id}`, formData);
            set({ currentProduct: response.data });
            await get().fetchProducts();
            toast.success("Product updated successfully!");
        } catch (error) {
            console.log(error);
            toast.error("Failed to update product.");
        } finally {
            set({ loading: false });
            // document.getElementById("edit-product-modal").close();
        }
    },
}));
