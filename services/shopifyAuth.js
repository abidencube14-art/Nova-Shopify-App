const axios = require("axios");
const crypto = require("crypto");

const config = require("../config/shopify");

function generateInstallUrl(shop) {

    const scopes = config.scopes;

    const redirectUri =
        `${config.appUrl}/auth/callback`;

    const state = crypto.randomBytes(16).toString("hex");

    return (
        `https://${shop}/admin/oauth/authorize` +
        `?client_id=${config.apiKey}` +
        `&scope=${scopes}` +
        `&redirect_uri=${redirectUri}` +
        `&state=${state}`
    );
}


async function exchangeCode(shop, code) {

    const response = await axios.post(
        `https://${shop}/admin/oauth/access_token`,
        {
            client_id: config.apiKey,
            client_secret: config.apiSecret,
            code
        }
    );

    return response.data;

}


module.exports = {
    generateInstallUrl,
    exchangeCode
};
