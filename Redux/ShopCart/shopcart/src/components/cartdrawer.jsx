import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, selectCartTotal, clearCart } from "../features/cart/cartslice";
import { closeCart } from "../features/ui/uiSlice";
import CartItem from "./cartitem";

export default function CartDrawer() {
  const isOpen = useSelector((state) => state.ui.isCartOpen);
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  var t =total;
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-20 flex justify-end bg-black/40">
      <aside className="flex h-full w-full max-w-sm flex-col bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Your cart</h2>
          <button
            onClick={() => dispatch(closeCart())}
            className="text-2xl text-slate-400 hover:text-slate-700"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="mt-10 flex-1 text-center text-slate-500">Your cart is empty.</p>
        ) : (
          <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        )}

        <div className="mt-6 border-t border-slate-200 pt-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <div> {t>=999 ? "Free Delivery" : `Add ${(999-t)} more for free deliver`} </div>
          <button
            onClick={() => dispatch(clearCart())}
            className="mt-4 w-full rounded-lg border border-slate-300 py-2 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Clear cart
          </button>
        </div>
      </aside>
    </div>
  );
}
