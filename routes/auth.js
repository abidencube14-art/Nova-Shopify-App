const express = require("express");

const router = express.Router();

const {
    generateInstallUrl,
    exchangeCode
} = require("../services/shopifyAuth");


router.get("/auth", (req,res)=>{

    const shop = req.query.shop;

    if(!shop){

        return res.status(400).json({
            error:"Missing shop parameter"
        });

    }


    const url =
        generateInstallUrl(shop);


    res.redirect(url);

});



router.get("/auth/callback",
async(req,res)=>{

    try{

        const {
            shop,
            code
        } = req.query;


        const token =
            await exchangeCode(
                shop,
                code
            );


        res.json({

            success:true,

            message:
            "Shopify authentication successful 🚀",

            shop,

            token

        });


    }catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

});


module.exports = router;
