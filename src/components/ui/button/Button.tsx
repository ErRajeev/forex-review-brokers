import { ButtonProps, ButtonVariant } from "@/src/types/ui";
import { FC } from "react";

const Button: FC<ButtonProps> = ({
  children,
  name,
  type,
  variant = "primary",
  className = "",
  ...props
}) => {
  const base =
    "px-4 py-2 rounded-md font-medium transition-all duration-200 cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[var(--color-primary)] text-white hover:bg-[var(--color-secondary)]",
    secondary:
      "bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)]",
    danger: "bg-red-600 text-white hover:bg-red-700",
    disabled: "bg-gray-300 text-gray-500 cursor-progress",
    outline:
      "bg-transparent text-[var(--color-primary)] border-1 border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white",
    ghost:
      "bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white",
    iconWithText:
      "flex items-center gap-2 bg-transparent text-[var(--color-primary)] border-1 border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white",
  };
  const customType = type ? type : "submit";

  return (
    <button
      type={customType}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children ?? name}
    </button>
  );
};

export default Button;
