/* eslint-disable @typescript-eslint/no-explicit-any */
import { Response } from "express";

export default function response(res: Response, statusCode: number, data: any) {
  return res.status(statusCode).json(data);
}
