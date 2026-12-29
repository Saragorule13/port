import { Bodies, Body, Composite, Constraint, Engine, Vector } from "matter-js";

export function createPlayground(stage: HTMLElement, activatePlayer: () => void) {
  const engine = Engine.create({ constraintIterations: 6 });
  let parts: HTMLElement[] = [];
  let letters: HTMLElement[] = [];
  let sprites: HTMLElement[] = [];

  // React can replace a sprite while the stage and its listeners stay mounted.
  function syncSprites() {
    const nextParts = Array.from(stage.querySelectorAll<HTMLElement>("[data-part]"));
    const nextLetters = Array.from(stage.querySelectorAll<HTMLElement>("[data-letter]"));
    const next = [...nextParts, ...nextLetters];
    if (next.length !== sprites.length || next.some((node, i) => node !== sprites[i])) {
      if (bodies.length) reset();
      parts = nextParts;
      letters = nextLetters;
      sprites = next;
    }
    return parts.length === 10;
  }
  const bodies: Body[] = [];
  const origins: Vector[] = [];
  let grip: Constraint | undefined;
  let pointer: number | undefined;
  let handleStart: Vector | undefined;
  let faceStart: Vector | undefined;
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let visible = true;
  let quiet = 0;
  const step = 1000 / 60;

  function tick(now: number) {
    frame = 0;
    if (!visible || !bodies.length) return;
    elapsed += Math.min(now - previous, 50);
    previous = now;
    while (elapsed >= step) {
      Engine.update(engine, step);
      elapsed -= step;
    }
    bodies.forEach(({ position, angle }, i) => {
      const delta = Vector.sub(position, origins[i]);
      sprites[i].style.transform = `translate3d(${delta.x}px,${delta.y}px,0) rotate(${angle}rad)`;
    });
    quiet = !grip && bodies.every(b => b.speed < .12 && b.angularSpeed < .01) ? quiet + 1 : 0;
    if (quiet < 45) frame = requestAnimationFrame(tick);
  }

  function wake() {
    quiet = 0;
    if (!frame && visible) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function start() {
    wake();
    if (bodies.length) return;
    stage.dataset.playing = "";
    const { width, height, x, y } = stage.getBoundingClientRect();
    const wall = (x: number, y: number, w: number, h: number) =>
      Bodies.rectangle(x, y, w, h, { isStatic: true, restitution: .45 });
    Composite.add(engine.world, [
      wall(width / 2, -75, width + 300, 150), wall(width / 2, height + 75, width + 300, 150),
      wall(-75, height / 2, 150, height), wall(width + 75, height / 2, 150, height),
    ]);
    sprites.forEach((node, i) => {
      const box = node.getBoundingClientRect();
      const origin = { x: box.left + box.width / 2 - x, y: box.top + box.height / 2 - y };
      origins.push(origin);
      const letter = i >= parts.length;
      const body = Bodies.rectangle(origin.x, origin.y, box.width * .93, box.height * (letter ? .82 : .92), {
        // The legs overlap the front of the seat, so let them pass in front of it.
        collisionFilter: { group: letter && node !== letters.at(-1) ? 0 : -1 }, frictionAir: .012, restitution: letter ? .65 : .38,
      });
      Body.setMass(body, letter ? 1.1 : i >= 8 ? 2 : .7);
      if (letter) {
        Body.setVelocity(body, { x: (Math.random() - .4) * 9, y: -Math.random() * 6 });
        Body.setAngularVelocity(body, (Math.random() - .5) * .2);
      }
      bodies.push(body);
      Composite.add(engine.world, body);
    });

    // Joint locations use the same pixel grid as the seated sprite.
    const unit = parts[9].offsetHeight / 24;
    const joint = (a: number, b: number, x: number, y: number) => {
      const pivot = { x: origins[9].x + (x - 16) * unit, y: origins[9].y + (y - 12) * unit };
      Composite.add(engine.world, Constraint.create({
        bodyA: bodies[a], bodyB: bodies[b],
        pointA: Vector.sub(pivot, origins[a]), pointB: Vector.sub(pivot, origins[b]),
        length: 0, stiffness: .85, damping: .16,
      }));
    };
    joint(8, 9, 13, 20);
    joint(8, 9, 19, 20);
    for (const side of [0, 1]) {
      joint(8, side, 12 + side * 8, 35);
      joint(side, side + 2, 11 + side * 10, 39);
      joint(8, side + 4, 7 + side * 18, 23);
      joint(side + 4, side + 6, 5.5 + side * 21, 30);
    }
  }

  function toss() {
    if (!syncSprites()) return;
    start();
    const direction = bodies[8].position.x > stage.clientWidth / 2 ? -1 : 1;
    bodies.slice(0, parts.length).forEach((body, i) => {
      Body.setVelocity(body, { x: direction * (i < 4 ? 3 : 10), y: -12 });
    });
  }

  function point(event: PointerEvent) {
    const rect = stage.getBoundingClientRect();
    return { x: Math.max(0, Math.min(rect.width, event.clientX - rect.x)),
      y: Math.max(0, Math.min(rect.height, event.clientY - rect.y)) };
  }

  function down(event: PointerEvent) {
    const node = (event.target as Element).closest<HTMLElement>("[data-part], [data-letter], [data-grab]");
    if (!node || pointer !== undefined || event.button !== 0) return;
    if (!syncSprites()) return;
    const index = node.hasAttribute("data-grab") ? 8 : sprites.indexOf(node);
    if (index < 0) return;
    event.preventDefault();
    stage.setPointerCapture(event.pointerId);
    pointer = event.pointerId;
    if (node === parts[9]) {
      faceStart = point(event);
      return;
    }
    if (node.matches("button")) {
      handleStart = point(event);
      return;
    }
    start();
    const body = bodies[index];
    if (!body) return release();
    const cursor = point(event);
    grip = Constraint.create({ pointA: cursor, bodyB: body, pointB: Vector.sub(cursor, body.position),
      length: 0, stiffness: .16, damping: .22 });
    Composite.add(engine.world, grip);
  }

  function move(event: PointerEvent) {
    if (pointer !== event.pointerId) return;
    const cursor = point(event);
    if (faceStart && Vector.magnitude(Vector.sub(cursor, faceStart)) > 6) {
      start();
      const head = bodies[9];
      grip = Constraint.create({ pointA: cursor, bodyB: head, pointB: Vector.sub(faceStart, head.position),
        length: 0, stiffness: .16, damping: .22 });
      Composite.add(engine.world, grip);
      faceStart = undefined;
    }
    if (handleStart && Vector.magnitude(Vector.sub(cursor, handleStart)) > 4) {
      handleStart = undefined;
      start();
      grip = Constraint.create({ pointA: cursor, bodyB: bodies[8], pointB: { x: 0, y: 0 },
        length: 0, stiffness: .16, damping: .22 });
      Composite.add(engine.world, grip);
    }
    if (grip) grip.pointA = cursor;
  }

  function release(event?: PointerEvent) {
    if (event && event.pointerId !== pointer) return;
    if (faceStart && event?.type === "pointerup") activatePlayer();
    faceStart = undefined;
    if (handleStart && event?.type === "pointerup") toss();
    handleStart = undefined;
    if (grip) Composite.remove(engine.world, grip);
    grip = undefined;
    pointer = undefined;
  }

  function reset() {
    release();
    cancelAnimationFrame(frame);
    frame = elapsed = 0;
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    bodies.length = origins.length = 0;
    delete stage.dataset.playing;
    sprites.forEach(node => node.style.removeProperty("transform"));
  }

  const resize = new ResizeObserver(reset);
  resize.observe(stage);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && bodies.length) wake();
  });
  observer.observe(stage);
  stage.addEventListener("pointerdown", down);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("lostpointercapture", release);
  return { toss, reset, dispose() {
    reset();
    resize.disconnect();
    observer.disconnect();
    stage.removeEventListener("pointerdown", down);
    stage.removeEventListener("pointermove", move);
    stage.removeEventListener("pointerup", release);
    stage.removeEventListener("pointercancel", release);
    stage.removeEventListener("lostpointercapture", release);
  }};
}
