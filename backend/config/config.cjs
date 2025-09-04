require('dotenv').config();

const base = {
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASS || null,
  database: process.env.DB_NAME || "api_roles_dev",
  dialect: "mysql",
  logging: false,
};

// Si hay socket, usá socket (y NO host)
if (process.env.DB_SOCKET) {
  base.dialectOptions = { socketPath: process.env.DB_SOCKET };
} else {
  base.host = process.env.DB_HOST || "127.0.0.1";
}

module.exports = {
  development: base,
  test: { ...base, database: process.env.DB_NAME_TEST || "api_roles_test" },
  production: { ...base, use_env_variable: "DATABASE_URL" }
};
