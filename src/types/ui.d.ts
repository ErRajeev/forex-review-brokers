import { ButtonHTMLAttributes, ReactNode, HTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "outline"
  | "ghost"
  | "iconWithText"
  | "disabled";

export type ButtonProps = {
  children?: React.ReactNode;
  name?: string | React.ReactNode;
  type?: string;
  variant?: ButtonVariant;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export type CardVariant = "default" | "primary" | "secondary" | "danger";

export type CardProps = {
  title?: string;
  description?: string;
  variant?: CardVariant;
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;
