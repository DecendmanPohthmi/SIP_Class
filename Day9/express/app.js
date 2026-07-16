import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Hello");
});

app.listen(4000, () => {
    console.log("Server is running... on port http://localhost:4000");
});