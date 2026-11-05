export type AppError = {
  statusCode: number | string;
  message: string;
};

export const createAppError = (statusCode: AppError['statusCode'], message: AppError['message']): AppError => ({
  statusCode,
  message,
});
