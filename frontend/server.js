const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", async (req, res) => {
  const { name, email } = req.body;

  const response = await axios.post(
    "http://backend:5000/submit",
    { name, email }
  );

  res.send(response.data);
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
