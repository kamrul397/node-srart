const express = require("express");
const data = require("./phones.json"); // { phones: [...] }
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("My first deployment!");
});

// return the array
app.get("/phones", (req, res) => {
  res.json(data.phones);
});

app.get("/phones/:id", (req, res) => {
  const id = String(req.params.id).trim(); // IDs are strings in your JSON
  console.log("I need data for", id);

  const phone = data.phones.find((p) => p.id === id); // search the array
  if (!phone) return res.status(404).json({ error: "Phone not found" });

  res.json(phone);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
