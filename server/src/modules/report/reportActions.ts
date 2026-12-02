import type { RequestHandler } from "express";

import reportRepository from "./reportRepository";

// Enregistrement d'un rapport de saisie (`POST /Appro/save-report`).
// Comportement identique au v4.2 : 400 si `fileName` ou `content` manque,
// 200 avec un message de confirmation sinon.
const add: RequestHandler = async (req, res, next) => {
  const { fileName, content } = req.body ?? {};

  if (
    typeof fileName !== "string" ||
    fileName === "" ||
    typeof content !== "string"
  ) {
    res.status(400).json({ message: "fileName and content are required." });
    return;
  }

  try {
    const savedReport = await reportRepository.create(fileName, content);

    res.status(200).json({
      message: `Report ${savedReport.fileName} saved successfully. in ${savedReport.filePath}`,
    });
  } catch (err) {
    next(err);
  }
};

export default { add };
