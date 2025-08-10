export interface Result<T> {
  isSuccess: boolean;
  errorMessage?: string;
  data?: T;
}