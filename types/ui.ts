export interface InputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export interface ButtonProps {
  label: string;
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  onClick?: () => void;
}
