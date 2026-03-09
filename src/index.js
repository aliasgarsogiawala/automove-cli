const robot = require("robotjs");

function start({ interval, radius }) {
  console.log(`automove running — cursor nudges every ${interval}s, ${radius}px radius.`);
  console.log("Press Ctrl+C to stop.\n");

  let step = 0;

  const tick = () => {
    const { x, y } = robot.getMousePos();
    const angle = (step % 4) * 90;
    const rad = (angle * Math.PI) / 180;
    const dx = Math.round(radius * Math.cos(rad));
    const dy = Math.round(radius * Math.sin(rad));
    robot.moveMouse(x + dx, y + dy);
    step++;
  };

  const id = setInterval(tick, interval * 1000);

  process.on("SIGINT", () => {
    clearInterval(id);
    console.log("\nautomove stopped.");
    process.exit(0);
  });
}

module.exports = { start };
