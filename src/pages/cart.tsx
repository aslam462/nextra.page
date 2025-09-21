'use client';

import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart } = useCart();

  // Empty cart
  if (cart.length === 0)
    return (
      <div
        style={{ minHeight: 'calc(100vh - 268px)' }}
        className="flex flex-col items-center justify-center p-10 text-gray-500"
      >
        <p className="text-lg">Your cart is empty</p>
      </div>
    );

  // Calculate total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-5">
      {/* Heading */}
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {/* Cart items */}
      {cart.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-2xl shadow-md shadow-gray-200 p-6 mb-6 flex items-center gap-6 hover:shadow-xl hover:scale-[1.01] transition-transform"
        >
          {/* Left: Product image */}
          <div className="w-32 h-32 flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="max-h-full object-contain"
            />
          </div>

          {/* Middle: Product details */}
          <div className="flex-1 space-y-2">
            <h2 className="font-semibold text-lg text-gray-800">
              {item.title}
            </h2>
            <p className="text-sm text-gray-500">{item.category}</p>
            <p className="text-green-600 font-bold text-xl">
              ${item.price.toFixed(2)}
            </p>
          </div>

          {/* Right: Remove button */}
          <div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="px-4 py-2 text-sm bg-red-100 text-red-600 rounded-full hover:bg-red-500 hover:text-white transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* Grand total section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mt-8 flex justify-between items-center">
        <span className="text-xl font-bold text-gray-800">Grand Total:</span>
        <span className="text-2xl font-bold text-green-600">
          ${totalPrice.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
