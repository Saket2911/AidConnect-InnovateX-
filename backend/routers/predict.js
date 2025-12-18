import express from 'express'
const router = express.Router();
import { spawn } from "child_process";

router.post("/", (req, res) => {
    const inputData = req.body;

    // Convert Yes/No to 1/0 for ML model
    if (inputData.has_chronic_disease === "Yes") inputData.has_chronic_disease = 1;
    else inputData.has_chronic_disease = 0;

    if (inputData.gender === "Male") inputData.gender = 0;
    else if (inputData.gender === "Female") inputData.gender = 1;
    else inputData.gender = 2;

    // Call Python script
    const python = spawn("python", ["backend/ml_predict.py", JSON.stringify(inputData)]);

    python.stdout.on("data", (data) => {
        const result = data.toString();
        res.json({ capability_percentage: parseFloat(result) });
    });

    python.stderr.on("data", (data) => {
        console.error(`Python error: ${data}`);
        res.status(500).json({ error: "Prediction failed" });
    });
});

export default router;
