import catModel from "../model/db.model.js";

export async function scrapeImages(req, res) {
    try {
        const response = await fetch("https://api.thecatapi.com/v1/images/search?limit=10");
        const data = await response.json();

        if (!response.ok) {
            throw new Error("Failed to fetch images");
        }

        console.log(`Fetched ${data.length} images from the API`);

        for (const item of data) {
            console.log(`Processing image URL: ${item.url}`);

            const cat = await catModel.create({
                image_url: item.url,
                votes: 0
            });

            console.log(`Saved image with ID: ${cat._id}`);
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch images" });
    }
}

export async function getImages(req, res) {
    try {
        const images = await catModel.aggregate([{ $sample: { size: 2 } }]);
        res.status(200).json(images);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch images" });
    }
}