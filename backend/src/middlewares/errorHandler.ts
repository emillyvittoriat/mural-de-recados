import { Request, Response, NextFunction } from 'express';

interface CustomError extends Error {
  statusCode?: number;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('[Error]', err.stack);
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Erro interno no servidor';

  // Na produção não retornaríamos detalhes do stack!
  res.status(statusCode).json({ error: message });
};
