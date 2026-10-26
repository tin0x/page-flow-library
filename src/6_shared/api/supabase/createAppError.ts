
export type AppError = {
  statusCode: number;
  message: string;
};

export const createAppError = (statusCode: AppError['statusCode'],  message: AppError['message']): AppError => ({
	statusCode,
	message,
})