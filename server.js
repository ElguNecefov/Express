const express = require('express');
const app = express();

const workers = [
    { id: 1, name: "Elgun Necefov", age: 20 },
    { id: 2, name: "Sebuhi Huseynli", age: 21 },
    { id: 3, name: "Aysun Alyarzade", age: 22 },
    { id: 4, name: "Rafael Qocuyev", age: 23 }
];

app.get('/workers', (req, res) => {
    res.json(workers);
});

app.get('/', (req, res) => {
    res.send("Home Page");
});

app.listen(3000, () => {
    console.log("calisdi");
    console.log("Link: http://localhost:3000/workers");
});