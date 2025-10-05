import { open } from "node:fs/promises";

/**
 * Opens JSON file and parses its data
 */
export const parseJson = async (filePath) => {
  if (!filePath.endsWith(".json")) {
    throw new Error("JSON file expected, but received " + filePath);
  }

  let file;

  try {
    file = await open(filePath);

    const rawData = await file.readFile({
      encoding: "utf-8",
    });

    return JSON.parse(rawData);
  } catch (error) {
    console.error(`Error parsing file ${filePath}. ${error.message} `);
    throw error;
  } finally {
    if (file) {
      file.close();
    }
  }
};
