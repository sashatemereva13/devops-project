import express from "express";

const app = express();
app.use(express.json());

// test route
app.get("/", (_req, res) => {
  res.send("devops project running");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

export default app;
