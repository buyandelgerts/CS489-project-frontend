import { useMemo, useState } from "react";
import type { OrderItem } from "../Model/OrderItem";
import { formatCurrency, TAX_RATE } from "../Utility";
import authService from "../service/AuthService";

const CheckoutPage = ({
  order,
  onCompletePayment,
  setIsLoading,
  onBack,
}: {
  order: OrderItem[];
  onCompletePayment: (status: "success" | "failure") => void;
  setIsLoading: (loading: boolean) => void;
  onBack: () => void;
}) => {
  const [tipPercentage, setTipPercentage] = useState<number>(0);
  const [customTip, setCustomTip] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<
    "Cash" | "Credit Card" | "Mobile"
  >("Cash");
  const [amountTendered, setAmountTendered] = useState<number>(0);

  const subtotal = useMemo(
    () => order.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [order]
  );
  const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);

  const tipAmount = useMemo(() => {
    if (customTip) return parseFloat(customTip) || 0;
    return subtotal * tipPercentage;
  }, [subtotal, tipPercentage, customTip]);

  const totalDue = useMemo(
    () => subtotal + tax + tipAmount,
    [subtotal, tax, tipAmount]
  );
  const changeDue = useMemo(
    () => (amountTendered > totalDue ? amountTendered - totalDue : 0),
    [amountTendered, totalDue]
  );

  const handleTipSelect = (percentage: number) => {
    setTipPercentage(percentage);
    setCustomTip("");
  };

  const handleCustomTipClick = () => {
    setTipPercentage(0);
  };

  const handleExactAmount = () => {
    setAmountTendered(totalDue);
  };

  const handleCompletePayment = async () => {
    let isSuccess = false;
    if (amountTendered < totalDue) {
      // alert(
      //   "Amount tendered is less than the total due. Please pay the full amount."
      // );
      onCompletePayment("failure");
      return;
    }
    setIsLoading(true);
    const token = authService.getToken();
    const orderItems = order.map((item) => {
      return {
        product: { id: item.id },
        quantity: item.quantity,
        price: item.price,
      };
    });
    const date = new Date();

    await new Promise((resolve, reject) => {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      setTimeout(async () => {
        const response = await fetch(`${backendUrl}/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            orderDate: date.toISOString().split("T")[0],
            totalAmount: totalDue,
            orderItems: orderItems,
            payment: {
              method: paymentMethod,
              amount: totalDue,
              paymentDate: date.toISOString().split("T")[0],
            },
          }),
        });
        if (!response.ok) {
          reject(new Error("Order could not be saved!"));
          return;
        }
        isSuccess = true;
        resolve(response.json());
      }, 500);
    }).finally(() => {
      setIsLoading(false);
      onCompletePayment(isSuccess ? "success" : "failure");
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen w-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans relative">
      <button
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center bg-white py-2 px-4 rounded-lg shadow hover:bg-gray-100 transition-colors z-10"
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
          className="mr-2"
        >
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Back to Order
      </button>
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: Order Summary */}
        <div className="lg:pr-8 lg:border-r lg:border-gray-200">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Checkout</h1>
          <p className="text-gray-500 mb-6">
            Review your order and select a payment method.
          </p>

          <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-4 -mr-4">
            {order.map((item) => (
              <div key={item.id} className="flex items-center">
                <img
                  src={new URL(item.imageUrl, import.meta.url).href}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-lg mr-4"
                />
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>
                <p className="ml-auto font-medium text-gray-700">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tip</span>
              <span>{formatCurrency(tipAmount)}</span>
            </div>
            <div className="flex justify-between text-gray-900 font-bold text-2xl pt-2">
              <span>Total Due</span>
              <span className="text-orange-500">
                {formatCurrency(totalDue)}
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h2 className="font-bold text-lg text-gray-800 mb-4">Add a Tip</h2>
            <div className="grid grid-cols-4 gap-3">
              {[0.15, 0.2, 0.25].map((p) => (
                <button
                  key={p}
                  onClick={() => handleTipSelect(p)}
                  className={`p-3 rounded-lg text-center font-semibold transition-colors ${
                    tipPercentage === p
                      ? "bg-orange-500 text-white"
                      : "bg-white hover:bg-orange-100"
                  }`}
                >
                  {(p * 100).toFixed(0)}%
                </button>
              ))}
              <button
                onClick={handleCustomTipClick}
                className={`p-3 rounded-lg text-center font-semibold transition-colors ${
                  customTip
                    ? "bg-orange-500 text-white"
                    : "bg-white hover:bg-orange-100"
                }`}
              >
                Custom
              </button>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="font-bold text-lg text-gray-800 mb-4">
              Payment Method
            </h2>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {(["Cash", "Credit Card", "Mobile"] as const).map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`p-3 rounded-lg text-center font-semibold transition-colors ${
                    paymentMethod === method
                      ? "bg-orange-500 text-white"
                      : "bg-white hover:bg-orange-100"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>

            {paymentMethod === "Cash" && (
              <div className="space-y-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-4 gap-3">
                  {[15, 20, 50].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setAmountTendered(amount)}
                      className="bg-white p-3 rounded-lg font-semibold hover:bg-orange-100"
                    >
                      {formatCurrency(amount)}
                    </button>
                  ))}
                  <button
                    onClick={handleExactAmount}
                    className="bg-orange-100 text-orange-700 p-3 rounded-lg font-semibold hover:bg-orange-200"
                  >
                    Exact
                  </button>
                </div>
                <div>
                  <label
                    htmlFor="amount-tendered"
                    className="text-sm font-medium text-gray-500 mb-1 block"
                  >
                    Amount Tendered
                  </label>
                  <input
                    type="number"
                    id="amount-tendered"
                    value={amountTendered || ""}
                    onChange={(e) =>
                      setAmountTendered(parseFloat(e.target.value) || 0)
                    }
                    placeholder="$ Amount Tendered"
                    className="w-full bg-white p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div className="flex justify-between text-lg font-semibold text-gray-800">
                  <span>Change Due:</span>
                  <span>{formatCurrency(changeDue)}</span>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleCompletePayment}
            className="w-full bg-orange-500 text-white font-bold py-4 rounded-lg mt-6 hover:bg-orange-600 transition-colors duration-200 text-lg"
          >
            Complete Payment
          </button>
          <div className="flex justify-around items-center mt-4 text-sm text-gray-600">
            <button className="flex items-center hover:text-orange-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-1.5"
              >
                <path d="M19 15v-3a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
                <path d="M17 19H7a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2Z" />
                <path d="M14 9V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v4" />
              </svg>
              Print Receipt
            </button>
            <button className="flex items-center hover:text-orange-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-1.5"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Email Receipt
            </button>
            <button className="hover:text-orange-500">No Receipt</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
