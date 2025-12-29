import { betterAuth } from "better-auth";
import { Pool } from "pg";

console.log("Database URL:", process.env.DATABASE_URL);

export const auth = betterAuth({
    database: new Pool({
        connectionString: process.env.DATABASE_URL,
    }),
    emailAndPassword: {
        enabled: true,
    },
    secret: process.env.AUTH_SECRET || "default-secret-change-in-production",
    trustedOrigins: ["http://localhost:3000"], // Frontend URL
});
