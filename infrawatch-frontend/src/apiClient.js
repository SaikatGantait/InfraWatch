export const checkHealth = async () => {
  try {
    const response = await fetch("http://localhost:8080/api/health");
    return await response.text();
  } catch (err) {
    console.error("Backend not reachable:", err);
  }
};
