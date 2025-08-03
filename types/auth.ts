export interface LoginFormData {
  phone: string;
  password: string;
}

export interface LoginFormProps {
  formData: LoginFormData;
  loading: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
}
