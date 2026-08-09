import 'dotenv/config';
import express from 'express';
// const {connectMongoDb} = require('./connect');
import connectMongoDb from './connect.js';
import urlRoute from './routes/url.js';
import URL from './models/url.js';

const app = express();

app.use(express.json());
app.use('/url', urlRoute);
connectMongoDb(process.env.URL).then(()=>console.log("Mongodb Connected"));

app.get("/:shortId", async (req, res) => {
    try {
        const shortId = req.params.shortId;
        const entry = await URL.findOneAndUpdate(
            {
                shortUrl: shortId
            },
            {
                $push: {
                    visitHistory: {
                        timestamp: Date.now()
                    }
                }
            }
        );

        if (!entry) {
            return res.status(404).json({
                error: "Short URL not found"
            });
        }

        return res.redirect(entry.redirectUrl);

    } catch (error) {
        return res.status(500).json({
            error: "Something went wrong",
            message: error.message
        });
    }
});
const PORT = 8001;
app.listen(PORT,()=>{
    console.log("Server is live on the port number", PORT);
});