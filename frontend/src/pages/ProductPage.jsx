import { useProductStore } from "../store/useProduct";
import { useNavigate, useParams } from "react-router-dom";
import { MoveLeftIcon } from "lucide-react";
import { useEffect } from "react";

const ProductPage = () => {
    const {
        currentProduct,
        fetchProduct,
        formData,
        loading,
        error,
        updateProduct,
        deleteProduct,
        setFormData,
    } = useProductStore();
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        fetchProduct(id);
    }, [fetchProduct, id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (error) {
        return <div className="alert alert-error mb-8">{error}</div>;
    }

    if (!currentProduct) {
        return null;
    }

    return (
        <div className="container mx-auto p-5 max-w-4xl">
            <button
                onClick={() => navigate("/")}
                className="btn btn-ghost mb-5"
            >
                <MoveLeftIcon />
                Back to Products
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <img
                        src={currentProduct.image}
                        alt={currentProduct.name}
                        className="w-full h-auto object-cover rounded-lg"
                    />
                </div>
                <div>
                    <h1>Edit Product</h1>
                    <h1 className="text-3xl font-bold mb-4">
                            {currentProduct.name}
                        </h1>
                        <p className="text-2xl text-primary mb-4">
                            ${Number(currentProduct.price).toFixed(2)}
                        </p>
                        <div className="form-control mb-4">
                            <label className="label">
                                <span className="label-text">Product Name</span>
                            </label>
                            <input
                                type="text"
                                className="input input-bordered"
                                value={formData.name || ""}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        name: e.target.value,
                                    })
                                }
                            />
                        </div>
                        <div className="form-control mb-4">
                            <label className="label">
                                <span className="label-text">Price</span>
                            </label>
                            <input
                                type="number"
                                className="input input-bordered"
                                value={formData.price || ""}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        price: e.target.value,
                                    })
                                }
                            />
                        </div>
                        <div className="form-control mb-4">
                            <label className="label">
                                <span className="label-text">Image URL</span>
                            </label>
                            <input
                                type="text"
                                className="input input-bordered"
                                value={formData.image || ""}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        image: e.target.value,
                                    })
                                }
                            />
                        </div>
                        <div className="flex gap-4">
                            <button
                                className="btn btn-primary"
                                onClick={() => updateProduct(id, formData)}
                            >
                                Update Product
                            </button>
                            <button
                                className="btn btn-error"
                                onClick={() => {
                                    deleteProduct(id);
                                    navigate("/");
                                }}
                            >
                                Delete Product
                            </button>
                        </div>
                </div>
            </div>
        </div>
    );
};
export default ProductPage;
