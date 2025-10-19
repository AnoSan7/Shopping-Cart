import {Link} from 'react-router-dom';
import {EditIcon,Trash2Icon} from 'lucide-react'
import {useProductStore} from '../store/useProduct.js';

const ProductCard=({product})=>{
    const {deleteProduct} = useProductStore();
    return(
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 cursor-pointer">
            <figure>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg">{product.name}</h2>
                <p className="text-2xl text-primary">{Number(product.price).toFixed(2)}</p>
                <div className="card-actions justify-end mt-4">
                    <Link to={`api/products/${product.id}`} className="btn btn-sm btn-info btn-outline">
                        <EditIcon className="size-4"/>
                    </Link>
                    <button className="btn btn-sm btn-error btn-outline" onClick={() => deleteProduct(product.id)}>
                        <Trash2Icon className="size-4"/>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard