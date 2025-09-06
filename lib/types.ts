export type AuthUser = {
  name: string;
  email: string;
  picture: string;
  phone: string;
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export interface UserAvatarProps {
  name: string;
  picture?: string;
  size?: number;
}
export interface UserInfoRowProps {
  icon: React.ReactNode;
  label: string;
}
