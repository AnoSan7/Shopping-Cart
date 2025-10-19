import { useEffect } from "react";
import { useProductStore } from "../store/useProduct.js";
import { LucideRefreshCw, PlusCircleIcon, PackageIcon } from "lucide-react";
import ProductCard from "../components/ProductCard.jsx";
import AddProductModal from "../components/AddProductModal.jsx";

const Homepage = () => {
    const { fetchProducts, products, loading, error } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    console.log({ products, loading, error });

    return (
        <main className="py-5">
            <div>
                <div className="flex justify-between mx-10 mb-5 items-center">
                    <button
                        className="h-5 flex items-center gap-2 btn btn-primary py-4"
                        onClick={() =>
                            document.getElementById("add-product-modal")
                                .showModal()
                        }
                    >
                        <PlusCircleIcon className="size-5" />
                        <span>Add Product</span>
                    </button>
                    <LucideRefreshCw
                        className="size-5 cursor-pointer active:animate-spin"
                        onClick={fetchProducts}
                    />
                </div>
            </div>
            <AddProductModal />
            {error && <div className="alert alert-error mb-8">{error}</div>}
            {products.length === 0 && !loading && (
                <div className="flex flex-col justify-center items-center min-h-[60vh] gap-5 text-2xl">
                    <div className="rounded-full p-4 bg-base-200/50">
                        <PackageIcon className="size-[2em]" />
                    </div>
                    <p>No products found.</p>
                    <p>Please add some products.</p>
                </div>
            )}
            {loading ? (
                <div className="flex justify-center items-center min-h-[60vh]">
                    <span className="loading loading-spinner loading-lg"></span>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-10">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </main>
    );
};
export default Homepage;
