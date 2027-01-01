import "dotenv/config";

import { env } from "node:process";

export const config = {
  PORT: process.env.PORT,
};
