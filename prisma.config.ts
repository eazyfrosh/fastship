import "dotenv/config";
import { defineConfig } from "prisma/config";
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  // Client generation does not connect to the database. This fallback keeps
  // install-time generation working before deployment secrets are configured.
  datasource: {
    url:
      process.env.DATABASE_URL ??
      "postgresql://fastship:fastship@localhost:5432/fastship?schema=public",
  },
});
