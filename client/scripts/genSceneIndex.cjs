const fs = require("fs");
const path = require("path");
const root = path.dirname(__dirname);
const chaptersFolder = root + "/src/chapters";
const folderNames = fs.readdirSync(chaptersFolder, { encoding: "utf-8" });
const providersFolder = root + "/src/providers";

const NAME_MAP = {
  0: "First",
  1: "Second",
  2: "Third",
  3: "Fourth",
  4: "Fifth",
  5: "Sixth",
  6: "Seventh",
  7: "Eighth",
  8: "Ninenth",
  9: "Tenth",
  10: "Eleventh",
};

const removeTs = (name) => name.replace(".ts", "");

const makeIndexFiles = () => {
  folderNames.forEach((folder) => {
    let indexTemplate = ``;

    const files = fs.readdirSync(path.join(chaptersFolder, folder)).filter((files) => files !== "index.ts");

    files.forEach((file) => {
      indexTemplate += `\nimport ${NAME_MAP[removeTs(file)]} from './${removeTs(file)}';`;
    });

    indexTemplate += `\nexport default [${files.map((file) => `{name: "${NAME_MAP[removeTs(file)]}", scene: ${NAME_MAP[removeTs(file)]}}`)}]`;

    fs.writeFileSync(path.join(chaptersFolder, folder, "index.ts"), indexTemplate);
  });
};

const providerTemplate = `
${folderNames
  .map((folder) => `\nimport ${folder} from '../chapters/${folder}/'`)
  .toString()
  .replaceAll(",", ";")}

export default [
    ${folderNames.map((folder) => `\n${folder}`)}
] as const;
`;

const makeProvider = () => {
  fs.writeFileSync(path.join(providersFolder, "scenes.ts"), providerTemplate);
};

makeIndexFiles();
makeProvider();
