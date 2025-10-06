import { Response } from "express";

export class HttpError extends Error {
  statusCode: number;
  code: string;

  constructor(message: string, statusCode = 400, code = "BAD_REQUEST") {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.name = "HttpError";
  }
}

export const created = <T>(res: Response, data: T) => res.status(201).json(data);
export const ok = <T>(res: Response, data: T) => res.status(200).json(data);
