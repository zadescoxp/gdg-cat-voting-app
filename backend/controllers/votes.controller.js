import catModel from "../model/db.model.js";

export async function voteController(req, res) {
    const { id } = req.params;

    try {
        const cat = await catModel.find({ _id: id });

        if (!cat) {
            return res.status(404).json({ error: "Cat not found" });
        }

        cat[0].votes += 1;
        await cat[0].save();

        res.status(200).json({ message: "Vote recorded", votes: cat[0].votes });
    } catch (error) {
        res.status(500).json({ error: "Failed to record vote" });
    }
}

export async function getTopVotes(req, res) {
    try {
        const topCats = await catModel.find().sort({ votes: -1 });
        res.status(200).json(topCats);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch top votes" });
    }
}