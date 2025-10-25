const PaymentStatusModal = ({
  type,
  onClose,
}: {
  type: "success" | "failure";
  onClose: () => void;
}) => {
  const isSuccess = type === "success";

  const title = isSuccess ? "Payment Successful!" : "Payment Failed";
  const message = isSuccess
    ? "The order has been sent to the kitchen."
    : "There was an issue processing the payment. Please try again.";
  const buttonText = isSuccess ? "Start New Order" : "Try Again";
  const iconColor = isSuccess ? "text-green-500" : "text-red-500";

  const icon = isSuccess ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-16 w-16"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-16 w-16"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center flex flex-col items-center">
        <div className={iconColor}>{icon}</div>
        <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">{title}</h2>
        <p className="text-gray-500 mb-6">{message}</p>
        <button
          onClick={onClose}
          className={`w-full ${
            isSuccess
              ? "bg-orange-500 hover:bg-orange-600"
              : "bg-red-500 hover:bg-red-600"
          } text-white font-bold py-3 rounded-lg transition-colors duration-200 text-lg`}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default PaymentStatusModal;
