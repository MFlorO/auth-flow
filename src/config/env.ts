require("dotenv").config();

module.exports = {
  IS_PROD: process.env.NODE_ENV === "production",
  PORT: process.env.PORT || 3000,
  DATABASE_URL: process.env.DATABASE_URL,
  jwt: {
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
    JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES || "15m",
    JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES || "7d"
  },
  seed: {
    ADMIN_EMAIL: process.env.ADMIN_EMAIL,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD
  },
  CORS_ORIGIN: process.env.NODE_ENV === "production" ?  process.env.CORS_ORIGIN : ["http://localhost:5173", "http://localhost:3001"]
};
