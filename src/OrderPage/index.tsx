import { useEffect, useMemo, useState } from "react";
import type { OrderItem } from "../Model/OrderItem";
import { categories } from "../mock/data";
import { formatCurrency, TAX_RATE } from "../Utility";
import type { MenuItem } from "../Model/MenuItem";
import authService from "../service/AuthService";
import { LogoutIcon } from "../Icons";

const OrderPage = ({
  order,
  menuItems,
  setOrder,
  onCheckout,
  onLogout,
  setIsLoading,
  setMenuItems,
}: {
  order: OrderItem[];
  menuItems: MenuItem[];
  setOrder: React.Dispatch<React.SetStateAction<OrderItem[]>>;
  onCheckout: () => void;
  onLogout: () => void;
  setIsLoading: (loading: boolean) => void;
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}) => {
  const [activeCategory, setActiveCategory] = useState<string>(
    categories[0].name
  );

  useEffect(() => {
    const getItems = async () => {
      setIsLoading(true);
      const token = authService.getToken();
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      await new Promise((resolve, reject) => {
        setTimeout(async () => {
          const response = await fetch(`${backendUrl}/products`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          });
          if (!response.ok) {
            reject(new Error("Items not found."));
            return;
          }
          setMenuItems(await response.json());
          resolve(response.statusText);
        }, 500);
      });
    };
    getItems();
    setIsLoading(false);
  }, []);

  const subtotal = useMemo(
    () => order.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [order]
  );

  const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);
  const total = useMemo(() => subtotal + tax, [subtotal, tax]);

  const addToOrder = (item: MenuItem): void => {
    if (!item?.id) {
      throw new Error("Invalid menu item provided");
    }

    setOrder((prevOrder: OrderItem[]) => {
      const itemIndex = prevOrder.findIndex(
        (orderItem) => orderItem.id === item.id
      );

      if (itemIndex > -1) {
        const updatedOrder = [...prevOrder];
        updatedOrder[itemIndex] = {
          ...updatedOrder[itemIndex],
          quantity: updatedOrder[itemIndex].quantity + 1,
        };
        return updatedOrder;
      } else {
        const newOrderItem: OrderItem = {
          ...item,
          quantity: 1,
          options: item.options
            ? Object.entries(item.options).map(([name, price]) => ({
                name,
                price,
              }))
            : undefined,
        };
        return [...prevOrder, newOrderItem];
      }
    });
  };

  const removeFromOrder = (itemId: number) => {
    setOrder((prevOrder) => prevOrder.filter((item) => item.id !== itemId));
  };

  const cancelOrder = () => {
    setOrder([]);
  };

  const sendToKitchen = async () => {
    // setIsLoading(true);
    // const token = authService.getToken();
    // setIsLoading(false);
    onCheckout();
  };

  const filteredMenuItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div className="bg-gray-50 h-screen w-screen flex font-sans">
      <aside className="w-64 bg-white p-6 border-r border-gray-200 flex flex-col">
        <div className="flex items-center mb-8">
          <div className="bg-gray-700 p-2 rounded-lg mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 21.35A6.35 6.35 0 0 0 16.35 15H18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1" />
              <path d="M4 8h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" />
              <path d="M6 2v2" />
              <path d="M10 2v2" />
              <path d="M14 2v2" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800">
              The Coffee House
            </h1>
            <p className="text-sm text-gray-500">Point of Sale</p>
          </div>
        </div>
        <nav className="flex-grow">
          <ul>
            {categories.map((category) => (
              <li key={category.name} className="mb-2">
                <button
                  onClick={() => setActiveCategory(category.name)}
                  className={`w-full text-left flex items-center p-3 rounded-lg transition-colors duration-200 ${
                    activeCategory === category.name
                      ? "bg-orange-100 text-orange-700 font-semibold"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {category.icon}
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <button
            onClick={onLogout}
            className="w-full text-left flex items-center p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors duration-200"
          >
            <LogoutIcon />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {activeCategory}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredMenuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => addToOrder(item)}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200 cursor-pointer text-center p-4 flex flex-col justify-between items-center"
            >
              <img
                src={new URL(item.imageUrl, import.meta.url).href}
                alt={item.name}
                className="w-fit h-32 object-cover rounded-md mb-4"
              />
              <div>
                <h3 className="font-semibold text-gray-700">{item.name}</h3>
                <p className="text-gray-500">{formatCurrency(item.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Right Order Panel */}
      <aside className="w-96 bg-white p-6 border-l border-gray-200 flex flex-col">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Current Order</h2>
        <div className="flex-grow overflow-y-auto -mr-6 pr-6">
          {order.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-400">
              <p>No items in order.</p>
            </div>
          ) : (
            order.map((item) => (
              <div
                key={`${item.id}-${item.name}`}
                className="flex items-center mb-4"
              >
                <img
                  src={new URL(item.imageUrl, import.meta.url).href}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-md mr-4"
                />
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    {formatCurrency(item.price)} x {item.quantity}
                  </p>
                </div>
                <p className="font-semibold text-gray-800 mr-4">
                  {formatCurrency(item.price * item.quantity)}
                </p>
                <button
                  onClick={() => removeFromOrder(item.id)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
        <div className="border-t border-gray-200 pt-4 mt-4">
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-600 mb-3">
            <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg text-gray-800 mb-4">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <button
            onClick={sendToKitchen}
            disabled={order.length === 0}
            className="w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Send to Kitchen
          </button>
          <button
            onClick={cancelOrder}
            disabled={order.length === 0}
            className="w-full bg-gray-200 text-gray-700 font-bold py-3 rounded-lg mt-2 hover:bg-gray-300 transition-colors duration-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            Cancel Order
          </button>
        </div>
      </aside>
    </div>
  );
};

export default OrderPage;
