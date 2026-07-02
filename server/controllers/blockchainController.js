const { ethers } = require("ethers");

exports.getBlockchainStatus = async (req, res) => {
    try {

        // Public Ethereum RPC
        const provider = new ethers.providers.JsonRpcProvider(
            "https://ethereum.publicnode.com"
        );

        const network = await provider.getNetwork();
        const latestBlock = await provider.getBlockNumber();

        res.status(200).json({
            success: true,
            network: network.name,
            chainId: network.chainId,
            latestBlock
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};