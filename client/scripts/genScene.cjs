const fs = require("fs");
const path = require("path");
const { argv } = require("process");
const root = path.dirname(__dirname);
const chaptersFolder = root + "/src/chapters";
const folderRoute = path.join(chaptersFolder, path.basename(argv[2]));
const sceneName = argv[3] + ".ts";

const template = `
import p5 from "p5";

export default (p5: p5) => {
  p5.setup = () => {
    p5.createCanvas(400, 400);
  };

  p5.draw = () => {
    p5.background(220);
    p5.ellipse(p5.mouseX, p5.mouseY, 50, 50);
  };
};
`;

fs.writeFileSync(path.join(folderRoute, sceneName), template);
