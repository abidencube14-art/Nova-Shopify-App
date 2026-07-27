const axios = require("axios");

const config = require("../config/shopify");

async function pingBackend() {

    const response = await axios.get(
        `${config.backendUrl}/test`
    );

    return response.data;

}

module.exports = {

    pingBackend

};
