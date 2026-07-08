interface ErrorMessageProps {
  message: string;
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div
      style={{
        textAlign: "center",
        color: "red",
        margin: "24px 0",
        fontSize: "18px",
      }}
    >
      <p>{message}</p>
    </div>
  );
};

export default ErrorMessage;
