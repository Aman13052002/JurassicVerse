import shortid from "shortid";
import URL from "../models/url.js";

// Generate a new short URL
async function handleGenerateNewShortUrl(req, res) {
    try {
        const body = req.body;

        if (!body.url) {
            return res.status(400).json({
                error: "URL is required"
            });
        }

        // Generate short ID
        const shortId = shortid.generate();

        // Save URL in database
        await URL.create({
            shortUrl: shortId,
            redirectUrl: body.url,
            visitHistory: []
        });

        return res.status(201).json({
            id: shortId
        });

    } catch (error) {
        return res.status(500).json({
            error: "Failed to generate short URL",
            message: error.message
        });
    }
}


// Get URL analytics
async function handleGetAnalytics(req, res) {
    try {
        const shortId = req.params.shortId;

        // Find using the same field where shortId was stored
        const result = await URL.findOneAndUpdate({
            shortUrl: shortId
        });

        if (!result) {
            return res.status(404).json({
                error: "Short URL not found"
            });
        }

        return res.status(200).json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory
        });

    } catch (error) {
        return res.status(500).json({
            error: "Failed to get analytics",
            message: error.message
        });
    }
}

export {
    handleGenerateNewShortUrl,
    handleGetAnalytics
};
