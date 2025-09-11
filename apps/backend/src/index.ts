import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { copyS3Folder } from "./services/aws";
dotenv.config()

const app = express();
app.use(express.json());
app.use(cors())

app.post("/project-create", async (req, res) => {
    const { codeId, language } = req.body;

    if (!codeId) {
        res.status(400).send("Bad Request");
        return;
    }

    await copyS3Folder(`base/${language}`, `code/${codeId}`);
    
    res.send("Project created")
})

const port = process.env.PORT || 3001;

app.listen(port, () => {
    console.log(`listening on *:${port}`);
});