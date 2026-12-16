// Target definitions in 1024x683 stage coordinates (scaled from 1746x1165 0abcdefghi.png)
const STAGE_SIZE = {
  width: 1024,
  height: 683
};

const TARGETS = [
  {
    id: "brick-steps",
    num: 1,
    title: "PolyU Brick (Left Steps)",
    clue: "Sitting on the stone planter ledge beside the left staircase",
    cx: 61,
    cy: 451,
    rx: 22,
    ry: 20,
    hitRx: 32,
    hitRy: 30,
    angle: 0,
    badgeOffset: { x: 0, y: -30 }
  },
  {
    id: "brick-bench",
    num: 2,
    title: "PolyU Brick (Tree Bench)",
    clue: "Resting on the circular wooden bench under the big tree",
    cx: 352,
    cy: 458,
    rx: 22,
    ry: 20,
    hitRx: 32,
    hitRy: 30,
    angle: 0,
    badgeOffset: { x: 0, y: -30 }
  },
  {
    id: "brick-polyu-sign",
    num: 3,
    title: "PolyU Brick (POLYU Sign)",
    clue: "Perched on top of the letter P in the POLYU lawn sign",
    cx: 632,
    cy: 446,
    rx: 32,
    ry: 28,
    hitRx: 42,
    hitRy: 38,
    angle: 0,
    badgeOffset: { x: 0, y: -38 }
  }
];
