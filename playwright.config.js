module.exports = {
  use: { channel: "msedge", baseURL: "http://127.0.0.1:8039" },
  webServer: {
    command: ".venv\\Scripts\\python.exe -m uvicorn main:app --port 8039",
    url: "http://127.0.0.1:8039",
    env: {
      CRM_DB: "test-results-" + Date.now() + ".db",
      CRM_MODEL_KEY: "",
      CRM_ACCOUNTS: "{}",
    },
  },
};
