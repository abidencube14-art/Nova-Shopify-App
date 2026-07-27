const express = require("express");

const router = express.Router();

const {

    pingBackend

} = require("../services/backend");

router.get("/backend-status", async (req, res) => {

    try {

        const data = await pingBackend();

        res.json({

            success: true,

            backend: data

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

module.exports = router;
