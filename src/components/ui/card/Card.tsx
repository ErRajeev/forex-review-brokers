import { CardProps, CardVariant } from "@/src/types/ui";
const Card = ({
  title,
  description,
  variant = "default",
  children,
  ...props
}: CardProps) => {
  const base = "rounded-2xl shadow-md p-6 transition-all duration-300";

  const variants: Record<CardVariant, string> = {
    default: "bg-white text-gray-900",
    primary: "bg-blue-50 text-blue-900 border border-blue-200",
    secondary: "bg-gray-50 text-gray-800 border border-gray-200",
    danger: "bg-red-50 text-red-900 border border-red-200",
  };

  return (
    <div className={`${base} ${variants[variant]}`} {...props}>
      {title && <h2 className="text-xl font-bold mb-2">{title}</h2>}
      {description && (
        <p className="text-sm mb-4 text-gray-600">{description}</p>
      )}
      {children}
    </div>
  );
};

export default Card;
