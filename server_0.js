const express = require("express");
const path = require("path");
const app = express();


// Accedo o arquivo estático
app.use(express.static(path.join(dirname, "static")));

//START SERVER
app.listen(3000, function () {
 console.log("Server running");
});

