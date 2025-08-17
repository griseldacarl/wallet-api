import {neon} from "@neondatabase/serverless"
import "dotenv/config";

//Creates a SQL connection
export const sql = neon(process.env.DATABASE_URL);