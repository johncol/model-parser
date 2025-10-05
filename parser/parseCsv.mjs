import { open } from "node:fs/promises";

/**
 * Opens CSV file and return list of arrays containing each line values
 */
export const parseCsv = async (filePath, headingRowId) => {
  if (!filePath.endsWith(".csv")) {
    throw new Error("CSV file expected, but received " + filePath);
  }

  const file = await open(filePath);

  const valuesList = [];

  for await (const line of file.readLines()) {
    if (line.trim() === "") {
      continue;
    }

    const values = line.split(",");
    const isHeadingRow = values[0] === headingRowId;
    if (isHeadingRow) {
      continue;
    }

    valuesList.push(values);
  }

  return valuesList;
};
