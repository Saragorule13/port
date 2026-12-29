import styles from "./Hero.module.css";

const palette: Record<string, string> = {
  k: "#211926", h: "#453043", l: "#775064", s: "#ffbf93", t: "#d88471",
  p: "#ff7980", r: "#e31244", d: "#971137", w: "#fff7e9", b: "#455377", a: "#7384aa",
};

const head = [
  "........kkkkkkkk........",
  "......kkrrrrrrrrkk......",
  ".....krwwrrrrrrrrrk.....",
  "....krwkkkkkkkkkkdrk....",
  "...krkkhhhhhhhhhhkkdk...",
  "...kkhhllllhhhhhhhhkk...",
  "..kkhhlhhhhhhhhlhhhhkk..",
  "..khhhhhhhkhhhhhhhhhhk..",
  "..khhhhhhkshhkhhhhhhhk..",
  ".kkhhhhhksshhskhhhhhhkk.",
  ".krkhhhkssssssskhhhhkrk.",
  "krwkhhkstsssssstkhhkwrrk",
  "krwkkssssssssssssskkwrrk",
  "krrkssskksssssskkssskrdk",
  "krrkssskwsssssskwssskrdk",
  "kdrkssskksssssskkssskddk",
  ".kdkspppsssssssspppskdk.",
  ".kkhkssssskkkkssssskhkk.",
  "..khhksssssssssssskhhk..",
  "..khhhkkttssssstkkhhhk..",
  ".khhhhhkkkkkkkkkkhhhhhk.",
  ".khhhhk..........khhhhk.",
  ".khhhk............khhhk.",
  "..kkk..............kkk..",
];

const hoodie = [
  "...kkkkkkkkkkkk...",
  "..krrrdttttdrrrk..",
  ".krprrrddddrrrprk.",
  "krrdrrrrrrrrrrdrrk",
  "krrrdwrrrrrrwdrrrk",
  "krrrdwrrrrrrwdrrdk",
  "krrrdwrrrrrrwdrrdk",
  "krrrdrrrrrrrrdrrdk",
  "krrdrrwwrrwwrrdrdk",
  "krrdrrrrwwrrrrdrdk",
  "krrdrrwwrrwwrrdrdk",
  "krrdrrrrrrrrrrdrdk",
  "krrdrddddddddrdrdk",
  "krrddrrrrrrrrddrdk",
  "kdrdrrrrrrrrrrdrdk",
  ".kddddddddddddddk.",
  ".kkkkkkkkkkkkkkkk.",
];

const sleeve = ["..kkk..",".krrrk.","kprrrrk","krrrrdk","krrrrdk","krrrrdk","krrrrdk","krrrddk","krrrddk",".kkkkk."];
const hand = ["krrrrdk","krrrrdk","krrrddk","krrrddk","krrrddk",".kdddk.",".kkkkk.",".ksssk.",".ksstk.","..kkk.."];
const jeans = [".kkkkkk.","kaaaaabk","kabbbbhk","kbbbbbhk","khhhhhhk","kkkkkkkk"];
const shoe = ["..kbbbbbhk","..kabbbbhk","..kbbbbbhk","..kbbbbbhk","..kbbbbbhk","..kbbbbhhk","..kaaaabbk","..kkkkkkkk",".kwwrrrwwk","kwwwwrrwwk","krrrrrrrrk","kkkkkkkkkk"];

function sprite(pixels: string[], x: number, y: number, flip = false, onActivate?: () => void) {
  const width = pixels[0].length;
  const paths: Record<string, string> = {};
  pixels.forEach((row, j) => [...row].forEach((color, i) => {
    if (color !== ".") paths[color] = (paths[color] ?? "") + `M${i} ${j}h1v1h-1Z`;
  }));
  return (
    <span data-part="" role={onActivate ? "button" : undefined} tabIndex={onActivate ? 0 : undefined}
      aria-label={onActivate ? "Play the last played track on Spotify" : undefined}
      onKeyDown={onActivate ? event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onActivate();
        }
      } : undefined}
      style={{ left: x + "em", top: y + "em", width: width + "em", height: pixels.length + "em" }}>
      <svg viewBox={`0 0 ${width} ${pixels.length}`} shapeRendering="crispEdges" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
        {Object.entries(paths).map(([color, path]) => <path key={color} fill={palette[color]} d={path} />)}
      </svg>
    </span>
  );
}

export default function PixelGirl({ onActivate }: { onActivate: () => void }) {
  return (
    <div className={styles.girl} data-grab="">
      {sprite(jeans, 7, 34)}
      {sprite(jeans, 17, 34, true)}
      {sprite(shoe, 5, 39)}
      {sprite(shoe, 17, 39, true)}
      {sprite(sleeve, 2, 21)}
      {sprite(sleeve, 23, 21, true)}
      {sprite(hand, 1, 28)}
      {sprite(hand, 24, 28, true)}
      {sprite(hoodie, 7, 19)}
      {sprite(head, 4, 0, false, onActivate)}
    </div>
  );
}
