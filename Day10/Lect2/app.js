import express from "express";
import datas from "./MOCK_DATA.json" with { type: "json" };
import fs from "fs";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Get all users
app.get("/api/user", (req, res) => {
    res.json(datas);
});

// Get user by ID
app.get("/api/user/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = datas.find((item) => item.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
});

// Add user
app.post("/api/add/users", (req, res) => {

    const body = req.body;

    console.log(body);

    datas.push({
        id: datas.length + 1,
        ...body
    });

    fs.writeFile(
        "./MOCK_DATA (2).json",
        JSON.stringify(datas),
        (err, data) => {
            if (err) {
                return res.status(500).json({ message: "Error writing file" });
            }

            res.json({
                message: "User added successfully",
                data: body
            });
        }
    );
});

// Delete user
app.delete("/api/delete/user/:id", (req, res) => {
    const id = Number(req.params.id);

    const x = datas.filter((item) => item.id !== id);

    fs.writeFile(
        "./MOCK_DATA (2).json",
        JSON.stringify(x),
        (err, data) => {
            if (err) {
                return res.status(500).json({ message: "Error writing file" });
            }

            res.json({
                message: "User delete successfully",
            });
        }
    );
})

// patch - update the selected data

app.patch('/api/users/:id', (req, res) => {

    const id = Number(req.params.id);

    let obj = datas.find((item) => item.id === id);

    console.log(obj);

    obj.first_name = req.body.first_name;

    console.log(obj);

    fs.writeFile('./MOCK_DATA (2).json', JSON.stringify(datas), (err, data) => {

        return res.json({ status: "successful" });

    });

});

app.listen(4000, () => {
    console.log("Server is running on http://localhost:4000");
});