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
