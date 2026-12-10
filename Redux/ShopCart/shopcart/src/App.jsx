import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartDrawer from "./components/cartdrawer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-6xl p-6">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Shop the latest</h1>
        <ProductList />
      </main>
      <CartDrawer />
    </div>
  );
}
