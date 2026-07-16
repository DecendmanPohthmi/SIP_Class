import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome");
});


// query
app.get("/q", (req, res) => {
    console.log(req.query);
    const name = req.query.q;

    res.send(`Hello ${name}`);
});

// http://localhost:4000/q?q=virat the first q is the route and the second q is to store the name object

// params
app.get('/name/:id', (req, res) => {
    const id = req.params.id;

    console.log(id);
    res.send(`My id is ${id}`);
})

app.listen(4000, () => {
    console.log("Server is running on http://localhost:4000");
});