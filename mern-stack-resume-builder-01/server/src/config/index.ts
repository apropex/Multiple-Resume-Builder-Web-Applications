import dotenv from "dotenv";
import { envChecker } from "../utils/envChecker";

// dotenv.config({ path: path.join(process.cwd(), ".env") });
dotenv.config();

interface iENV {
  node_env: string;
  port: number;
  database_url: string;
  jwt_secret: string;
  client_url: string;
}

const _env = {
  node_env: process.env.NODE_ENV,
  port: Number(process.env.PORT),
  database_url: process.env.DATABASE_URL,
  jwt_secret: process.env.JWT_SECRET,
  client_url: process.env.CLIENT_URL,
} as iENV;

envChecker(_env);

export default _env;
