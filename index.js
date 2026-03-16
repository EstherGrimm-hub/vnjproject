const express = require("express");
const path = require("path");
const app = express();

const PORT = 3000;

// serve static
app.get("/admin.html", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "admin.html"));
});
app.use(express.static(path.join(__dirname, "frontend")));
app.get("/admin.html", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "admin.html"));
});
app.use(express.static(path.join(__dirname, "views")));   // <-- sửa dòng này
app.get("/checkout.html", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "checkout.html"));
});
// route homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// route product page
app.get("/product.html", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "product.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});