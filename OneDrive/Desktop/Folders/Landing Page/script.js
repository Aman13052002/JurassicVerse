const world =
document.getElementById("world");

const portal =
document.getElementById("portal");

const curtainLeft =
document.getElementById("curtainLeft");

const curtainRight =
document.getElementById("curtainRight");

const hero =
document.getElementById("hero");

const cta =
document.getElementById("cta");

const clamp = (
  v,
  min,
  max
) => Math.max(min, Math.min(max, v));

const lerp = (
  a,
  b,
  t
) => a + (b - a) * t;

const easeInOut = t =>
t < 0.5
? 2*t*t
: -1+(4-2*t)*t;

let scrollProgress = 0;

let targetX = 0;
let targetY = 0;

let rx = 0;
let ry = 0;

window.addEventListener(
  "mousemove",
  e => {

    targetX =
      (e.clientX -
      innerWidth/2) /
      (innerWidth/2);

    targetY =
      (e.clientY -
      innerHeight/2) /
      (innerHeight/2);
  }
);

function updateScroll(){

  const max =
  document.body.scrollHeight -
  innerHeight;

  scrollProgress =
  clamp(
    scrollY/max,
    0,
    1
  );
}

window.addEventListener(
  "scroll",
  updateScroll,
  {passive:true}
);

updateScroll();

function tick(){

  rx = lerp(
    rx,
    targetX,
    0.07
  );

  ry = lerp(
    ry,
    targetY,
    0.07
  );

  const eased =
  easeInOut(
    scrollProgress
  );

  const worldScale =
  lerp(
    1,
    1.18,
    scrollProgress
  );

  const portalScale =
  lerp(
    1,
    7.5,
    scrollProgress
  );

  world.style.transform =
  `scale(${worldScale})
   translate3d(
   ${rx*6}px,
   ${ry*6}px,
   0)`;

  portal.style.transform =
  `scale(${portalScale})
   translate3d(
   ${rx*7}px,
   ${ry*7}px,
   0)`;

  portal.style.opacity =
  clamp(
    1 -
    (scrollProgress-0.65)/0.2,
    0,
    1
  );

  const shift =
  62 +
  eased*150;

  const curtainScale =
  lerp(
    1,
    1.3,
    scrollProgress
  );

  curtainLeft.style.transform =
  `
  translateX(calc(-${shift}% + ${rx*14}px))
  translateY(${ry*4}px)
  scale(${curtainScale})
  `;

  curtainRight.style.transform =
  `
  translateX(calc(${shift}% + ${rx*14}px))
  translateY(${ry*4}px)
  scale(${curtainScale})
  `;

  hero.style.opacity =
  clamp(
    1 -
    scrollProgress/0.22,
    0,
    1
  );

  cta.style.opacity =
  clamp(
    (scrollProgress-0.68)/0.16,
    0,
    1
  );

  requestAnimationFrame(
    tick
  );
}

requestAnimationFrame(
  tick
);