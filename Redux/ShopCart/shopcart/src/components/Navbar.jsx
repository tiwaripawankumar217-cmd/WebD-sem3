import { useSelector, useDispatch } from "react-redux";
import { selectCartCount } from "../features/cart/cartslice";
import { openCart } from "../features/ui/uiSlice";

export default function Navbar() {
  const count = useSelector(selectCartCount);
  const dispatch = useDispatch();

  return (
    <nav className="sticky top-0 z-10 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <span className="text-xl font-extrabold text-indigo-600">ShopKart</span>
        <button
          onClick={() => dispatch(openCart())}
          className="relative rounded-full bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
        >
          Cart
          {count > 0 && (
            <span className="absolute -right-2 -top-2 rounded-full bg-rose-500 px-2 text-sm">
              {count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
