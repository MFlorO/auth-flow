import { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/errors";

export function errorHandler( err: unknown, _req: Request, res: Response, _next: NextFunction) {

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      error: {
        message: err.message,
        code: err.code,
      },
    });
  }

  console.error("Unexpected error:", err);

  return res.status(500).json({
    error: {
      message: "Internal Server Error",
      code: "INTERNAL_SERVER_ERROR",
    },
  });
}
