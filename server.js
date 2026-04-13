const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/bill", (req, res) => {
    let items = req.body;

    if (!items || items.length === 0) {
        return res.send("No items received");
    }

    let input = items.length + "\n";
    items.forEach(i => {
        input += i.price + " " + i.qty + "\n";
    });

    const exePath = path.join(__dirname, "billing.exe");

    const child = spawn(exePath);

    let output = "";

    child.stdin.write(input);
    child.stdin.end();

    child.stdout.on("data", (data) => {
        output += data.toString();
    });

    child.stderr.on("data", (data) => {
        console.log("ERROR:", data.toString());
    });

    child.on("close", () => {
        res.send(output || "No output from C++");
    });
});

app.listen(5000, () => {
    console.log("✅ Server running at http://localhost:5000");
});