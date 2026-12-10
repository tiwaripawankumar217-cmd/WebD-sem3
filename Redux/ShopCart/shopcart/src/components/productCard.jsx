import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartslice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector((state) =>
  state.cart.items.find(
    (item) => item.id === product.id
  )
);

  return (
    <div className="rounded-2xl bg-white p-6 shadow transition hover:shadow-lg">
      <div className="flex h-32 items-center justify-center rounded-xl bg-indigo-50 text-6xl">
        {product.emoji}
      </div>
      <h3 className="mt-4 font-semibold text-slate-800">{product.name}</h3>
      <p className="text-sm text-slate-500">{product.category}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-lg font-bold">₹{product.price}</span>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
         {inCart ? `In cart (${inCart.quantity})`
        : "Add to cart"}

        </button>
      </div>
    </div>
  );
}
