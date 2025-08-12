export default (p5: P5) => {
  class Walker {
    public x = 0;
    public y = 0;

    constructor(x: number, y: number) {
      this.x = x;
      this.y = y;
    }

    show() {
      p5.strokeWeight(5);
      p5.stroke(0);
      p5.point(this.x, this.y);
    }

    step() {
      let yStep = p5.random(-1, 1);
      let xStep = p5.random(-1, 1);
      // if (p5.random(0, 100) <= 20) yStep = p5.abs(yStep);
      // if (p5.random(0, 100) <= 20) xStep = p5.abs(xStep);

      this.x += xStep;
      this.y += yStep;
    }
  }

  let walker: Walker;

  p5.setup = () => {
    p5.createCanvas(640, 240);
    walker = new Walker(p5.width / 2, p5.height / 2);
    p5.background(200);
  };

  p5.draw = () => {
    walker.step();
    walker.show();
  };
};
