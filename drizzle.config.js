export default {
  dialect: "postgresql",
  schema: "./src/utils/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_6DA8TcyYhgOF@ep-dawn-band-ab9bfk7g-pooler.eu-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    connectionString:
      "postgresql://neondb_owner:npg_6DA8TcyYhgOF@ep-dawn-band-ab9bfk7g-pooler.eu-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  },
};
