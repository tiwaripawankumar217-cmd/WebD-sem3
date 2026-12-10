
import { products } from "../data/products";
import ProductCard from "./productCard";
import { setCategory } from "../features/ui/filterSlice";
import { useSelector, useDispatch } from "react-redux";

export default function ProductList() {

    const dispatch = useDispatch();

    const category = useSelector(
        (state) => state.filter.category
    );

    const categories = [
        "all",
        "electronics",
        "bags",
        "stationery",
        "fashion"
    ];

    const filteredProducts = category === "all"
        ? products
        : products.filter(
            (product) => product.category === category
        );

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">

                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => dispatch(setCategory(cat))}
                        className={`px-5 py-2 rounded-full font-medium capitalize transition duration-300
                            ${
                                category === cat
                                    ? "bg-blue-600 text-white shadow-md"
                                    : "bg-white text-gray-700 hover:bg-blue-100"
                            }`}
                    >
                        {cat}
                    </button>
                ))}

            </div>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-6">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))

                ) : (
                    <p className="text-gray-500">
                        No products found.
                    </p>
                )}
                

            </div>

        </div>
    );
}
