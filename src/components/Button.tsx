const Button = ({
  onClick,
  children,
  className,
}: {
  onClick?: () => void;
  children?: React.ReactNode | string;
  className?: string;
}) => {
  return (
    <button className={`button ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
