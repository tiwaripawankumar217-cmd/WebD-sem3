import { useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity, removeFromCart } from "../features/cart/cartslice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
      <span className="text-3xl">{item.emoji}</span>
      <div className="flex-1">
        <p className="font-semibold">{item.name}</p>
        <p className="text-sm text-slate-500">
          ₹{item.price} × {item.quantity}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => dispatch(decreaseQuantity(item.id))}
          className="h-8 w-8 rounded-full bg-slate-100 font-bold hover:bg-slate-200"
        >
          −
        </button>
        <span className="w-6 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => dispatch(increaseQuantity(item.id))}
          className="h-8 w-8 rounded-full bg-slate-100 font-bold hover:bg-slate-200"
        >
          +
        </button>
      </div>
      <button
        onClick={() => dispatch(removeFromCart(item.id))}
        className="text-sm text-rose-500 hover:underline"
      >
        Remove
      </button>
    </div>
  );
}
