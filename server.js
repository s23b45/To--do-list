const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "todo_db"
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
        return;
    }

    console.log("MySQL Connected");
});


// Get All Tasks
app.get("/tasks", (req, res) => {

    const sql = "SELECT * FROM tasks";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
});


// Add Task
app.post("/tasks", (req, res) => {

    const { task } = req.body;

    const sql =
        "INSERT INTO tasks(task,status) VALUES (?,false)";

    db.query(sql, [task], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Task Added Successfully"
        });
    });
});


// Update Task Status
app.put("/tasks/:id", (req, res) => {

    const id = req.params.id;

    const sql =
        "UPDATE tasks SET status = NOT status WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Task Updated"
        });
    });
});


// Delete Task
app.delete("/tasks/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM tasks WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Task Deleted"
        });
    });
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});