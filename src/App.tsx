import { useState } from "react";
import "./App.css";
import LoginPage from "./Login";
import CheckoutPage from "./CheckOutPage";
import type { OrderItem } from "./Model/OrderItem";
import OrderPage from "./OrderPage";
import authService from "./service/AuthService";
import Loader from "./Loader";
import type { MenuItem } from "./Model/MenuItem";
import PaymentStatusModal from "./PaymentStatusModal";

export default function App() {
  type Page = "order" | "checkout";
  const [currentPage, setCurrentPage] = useState<Page>("order");
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [authToken, setAuthToken] = useState<string | null>(
    authService.getToken()
  );
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<
    "success" | "failure" | null
  >(null);

  const handleLogin = async (
    username: string,
    password: string
  ): Promise<void> => {
    const token = await authService.login(username, password);
    setAuthToken(token.token);
    setCurrentPage("order");
  };

  const handleRegister = async (
    username: string,
    password: string
  ): Promise<void> => {
    const token = await authService.register(username, password);
    setAuthToken(token);
    setCurrentPage("order");
  };

  const handleLogout = () => {
    authService.logout();
    setAuthToken(null);
  };

  const handleCheckout = () => {
    if (order.length > 0) {
      setCurrentPage("checkout");
    }
  };

  const handleBackToOrder = () => {
    setCurrentPage("order");
  };

  const handleCompletePayment = (status: "success" | "failure") => {
    setPaymentStatus(status);
    setOrder([]);
    setCurrentPage("order");
  };

  const handleModalClose = () => {
    if (paymentStatus === "success") {
      setOrder([]);
      setCurrentPage("order");
    }
    setPaymentStatus(null);
  };

  if (!authToken) {
    return <LoginPage onLogin={handleLogin} onRegister={handleRegister} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "order":
        return (
          <OrderPage
            order={order}
            menuItems={menuItems}
            setOrder={setOrder}
            onCheckout={handleCheckout}
            onLogout={handleLogout}
            setIsLoading={setIsLoading}
            setMenuItems={setMenuItems}
          />
        );
      case "checkout":
        const sampleOrder: OrderItem[] = [
          {
            id: 7,
            name: "Espresso",
            price: 2.5,
            quantity: 2,
            imageUrl: "https://placehold.co/150x150/949095/333?text=Espresso",
          },
          {
            id: 1,
            name: "Latte",
            price: 4.5,
            quantity: 1,
            imageUrl: "https://placehold.co/150x150/f0e9e1/333?text=Latte",
          },
          {
            id: 12,
            name: "Croissant",
            price: 3.75,
            quantity: 1,
            imageUrl: "https://placehold.co/150x150/b5afaa/333?text=Croissant",
          },
        ];
        return (
          <CheckoutPage
            order={order.length > 0 ? order : sampleOrder}
            onCompletePayment={handleCompletePayment}
            setIsLoading={setIsLoading}
            onBack={handleBackToOrder}
          />
        );
      default:
        return (
          <OrderPage
            order={order}
            menuItems={menuItems}
            setOrder={setOrder}
            onCheckout={handleCheckout}
            onLogout={handleLogout}
            setIsLoading={setIsLoading}
            setMenuItems={setMenuItems}
          />
        );
    }
  };

  return (
    <div className="antialiased text-slate-700">
      {isLoading && <Loader />}
      {paymentStatus && (
        <PaymentStatusModal type={paymentStatus} onClose={handleModalClose} />
      )}
      {renderPage()}
    </div>
  );
}
