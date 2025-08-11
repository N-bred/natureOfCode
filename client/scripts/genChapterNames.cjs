const fs = require("fs");
const path = require("path");
const root = path.dirname(__dirname);
const chaptersFolder = root + "/src/chapters";
const folderNames = fs.readdirSync(chaptersFolder, { encoding: "utf-8" });
const providersFolder = root + "/src/providers";
const template = `
export default [${folderNames.map((folder) => `"${folder}"`)}]
`;

fs.writeFileSync(providersFolder + "/chapters.ts", template);
