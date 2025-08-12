export default (p5: P5) => {
  const bars: number[] = [];
  const count = 100;
  const WIDTH = 600;
  const HEIGHT = 400;
  const w = WIDTH / count;

  p5.setup = () => {
    p5.createCanvas(WIDTH, HEIGHT);
    for (let i = 0; i < count; ++i) {
      bars[i] = 0;
    }
  };

  p5.draw = () => {
    p5.background(220);
    const index = p5.floor(p5.random(count));
    bars[index] += 10;
    p5.stroke(0);
    p5.fill(255);

    for (let i = 0; i < count; ++i) {
      const y = bars[i];
      p5.rect(i * w, HEIGHT - y, w, y);
    }

    if (p5.mouseIsPressed) {
      const i = p5.floor((p5.mouseX / WIDTH) * count);
      const y = bars[i];
      p5.fill(80);
      p5.rect(i * w, HEIGHT - y, w, y);
    }
  };
};
