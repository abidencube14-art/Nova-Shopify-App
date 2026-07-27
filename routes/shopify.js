const express = require("express");

const axios = require("axios");

const router = express.Router();

router.get("/", (req, res) => {

    res.json({

        success: true,

        app: "Nova Shopify App",

        status: "Running"

    });

});

router.get("/health", (req, res) => {

    res.json({

        success: true,

        backend: "Connected"

    });

});

router.get("/demo", async (req, res) => {

    try {

        const response = await axios.get(

            `${process.env.NOVA_AI_URL}/linkwa/demo-payment`

        );

        res.json(response.data);

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

module.exports = router;
