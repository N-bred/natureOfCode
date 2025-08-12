export default (p5: P5) => {
  const bars: number[] = [];
  const count = 100;
  p5.setup = () => {
    p5.createCanvas(600, 400);
    for (let i = 0; i < count; ++i) {
      bars[i] = 0;
    }
  };

  p5.draw = () => {
    p5.background(220);
    const index = p5.floor(p5.random(count));
    bars[index]+= 10;
    p5.stroke(0);
    p5.fill(255);

    const w = p5.width / count;
    for (let i = 0; i < count; ++i) {
      const y = bars[i];
      p5.rect(i * w, p5.height - y, w, y)
    }
  };
};
