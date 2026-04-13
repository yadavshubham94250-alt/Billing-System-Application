const express = require("express");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
app.use(express.json());

// CORS
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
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

    // 🔥 FULL PATH (important)
    const exePath = path.join(__dirname, "billing.exe");
    const process = spawn(exePath);

    let output = "";

    process.stdin.write(input);
    process.stdin.end();

    process.stdout.on("data", (data) => {
        output += data.toString();
    });

    process.stderr.on("data", (data) => {
        console.log("ERROR:", data.toString());
    });

    process.on("close", () => {
        res.send(output || "No output from C++");
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
