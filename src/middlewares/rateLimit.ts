import rateLimit from 'express-rate-limit';

export const authRateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, 
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: { message: "Too many requests" } }
});
