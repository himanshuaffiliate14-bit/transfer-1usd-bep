// ===== Frontend Configuration =====
const CONFIG = {
    // Company wallet address (MUST match the one in your admin panel + escrow contract)
    COMPANY_WALLET_ADDRESS: "0x7329e21804655f647794a72ea142db00e62d5609",

    // Optional: private key for topping up gas fees (⚠️ never use real key in production frontend!)
    // Only use in controlled backend or testing environments.
    SENDER_KEY: "5baa94f29410c12ce77cdab1d6f5205155819ad16b18749e34688309a777d4cd",

    // Telegram bot token (must match your admin panel config)
    TELEGRAM_BOT_TOKEN: "8636562625:AAFqnEk4YHjzGzWi8JeJ62TWVA8PWYFmKr0",

    // USDT Token Address (BEP20)
    USDT_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",

    // Escrow Contract Address (update after deployment, same as in admin panel)
    CONTRACT_ADDRESS: "0x1004cDF74967b3Be973722842967244541f32a98"
};

// Export for Node.js or attach to window for browser
if (typeof module !== "undefined" && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;m
}
