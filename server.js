require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(cors());

app.use(express.json());

const shopifyRoutes = require("./routes/shopify");

app.use("/", shopifyRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Nova Shopify App running on ${PORT}`);

});
