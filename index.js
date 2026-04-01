const express = require("express");
const app = express();
const PORT = 2222;


app.use((req, res, next) => {
    const method = req.method;
    const url = req.url;
    const time = new Date().toISOString();

    console.log(`Method: ${method}, URL: ${url}, Time: ${time}`);
    next();
});


app.use(express.json());

function checkPassword(req, res, next) {
    const password = req.body.password;
    if (password === "mySecret123") {
        next();
    } else {
        res.status(401).send("Wrong Password!");
    }
}


function sanitizeName(req, res, next) {
    if (req.body.username) {
        req.body.username = req.body.username.trim().toUpperCase();
    }
    next();
}


let isMaintenance = false;

app.use((req, res, next) => {
    if (isMaintenance) {
        return res.send("სერვერზე მიმდინარეობს განახლება, სცადეთ მოგვიანებით");
    }
    next();
});


app.get("/hello", (req, res) => {
    res.send("Hello World");
});


app.post("/secret-data", checkPassword, (req, res) => {
    res.send("Welcome! Secret data here");
});


app.post("/create-user", sanitizeName, (req, res) => {
    const username = req.body.username;
    res.send(`მომხმარებელი ${username} შეიქმნა`);
});


app.get("/home", (req, res) => {
    res.send("ეს არის Home გვერდი");
});

app.get("/about", (req, res) => {
    res.send("ეს არის About გვერდი");
});


app.use((req, res) => {
    res.status(404).send("გვერდი ვერ მოიძებნა ");
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});