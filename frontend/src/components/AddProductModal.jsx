import { useProductStore } from "../store/useProduct";
import {Package2Icon,XIcon} from "lucide-react";
// import {}
const AddProductModal = () => {
    const {addProduct,formData,setFormData} = useProductStore();
    return (
        <dialog id="add-product-modal" className="modal">
            <div className="modal-box">
                <form method="dialog">
                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"><XIcon /></button>
                </form>
                <h3 className="font-bold text-lg mb-5" >Add New Product</h3>
                <form onSubmit={addProduct}>
                    <div className="grid gap-6">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text text-base font-medium">Product Name</span>
                            </label>
                            <div className="grid items-center grid-cols-[24px_auto] gap-2">
                                <Package2Icon className="text-center" />
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Product Name"
                                    className="input input-bordered w-full pl-2 text-[1rem]"
                                    value={formData.name}
                                    onChange={e=>setFormData({...formData,name:e.target.value})}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text text-base font-medium">Product Price</span>
                            </label>
                            <div className="grid items-center grid-cols-[24px_auto] gap-2">
                                <span className="text-center">$</span>
                                <input
                                    type="number"
                                    name="price"
                                    step="0.01"
                                    placeholder="0.00"
                                    className="input input-bordered w-full pl-2 text-[1rem]"
                                    value={formData.price}
                                    onChange={e=>setFormData({...formData,price:e.target.value})}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text text-base font-medium">Product Image URL</span>
                            </label>
                            <input
                                type="url"
                                name="image"
                                placeholder="https://example.com/image.jpg"
                                className="input input-bordered w-full"
                                value={formData.image}
                                onChange={e=>setFormData({...formData,image:e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-control">
                            <div className="modal-action">
                                <button type="submit" className="btn btn-primary w-full">
                                    Add Product
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </dialog>
    );
}

export default AddProductModal;