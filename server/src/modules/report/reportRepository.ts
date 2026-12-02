import fs from "node:fs/promises";
import path from "node:path";

import { REPORTS_DIRECTORY } from "../../lib/config";

// Accès disque pour les rapports « Enregistrer ».
// Port de `POST /Appro/save-report` du v4.2 : même format de fichier `.txt`,
// même recherche de nom libre (`rapport.txt`, `rapport-1.txt`, ...).

type SavedReport = {
  fileName: string;
  filePath: string;
};

class ReportRepository {
  // Renvoie un chemin libre en suffixant par un compteur si le fichier existe
  private async findAvailableFilePath(fileName: string): Promise<string> {
    let finalFilePath = path.join(REPORTS_DIRECTORY, `${fileName}.txt`);
    let counter = 1;

    while (true) {
      try {
        await fs.access(finalFilePath);
      } catch {
        return finalFilePath;
      }

      finalFilePath = path.join(
        REPORTS_DIRECTORY,
        `${fileName}-${counter}.txt`,
      );
      counter++;
    }
  }

  async create(fileName: string, content: string): Promise<SavedReport> {
    await fs.mkdir(REPORTS_DIRECTORY, { recursive: true });

    const filePath = await this.findAvailableFilePath(fileName);

    await fs.writeFile(filePath, content, "utf-8");

    return { fileName: path.basename(filePath), filePath };
  }
}

export default new ReportRepository();
export type { SavedReport };
