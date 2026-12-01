require('dotenv').config();

const express = require("express");
const cors = require("cors")

const app = express();

app.use(cors({origin: "http://public-ip"}));
app.use(express.json());

// Routes
const products = require("./routes/products");
const users = require("./routes/users");

app.get("/", (req, res) => {
    res.status(200).json({
        message: "API ONLINE",
        status: '200'
    });
});

app.use("/", products);
app.use("/", users);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});