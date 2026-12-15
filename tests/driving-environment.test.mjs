import { readFile } from "node:fs/promises";
import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { createRequire } from "node:module";

// Use one Three.js instance, matching the model loader's instanceof checks.
const require = createRequire(import.meta.url);
const { Box3, BoxGeometry, Group, Matrix4, Mesh, MeshStandardMaterial, Vector3 } = require("three");
async function load(path, localStorage) {
  const result = await build({ entryPoints: [path], bundle: true, packages: "external",
    format: "cjs", platform: "node", write: false, target: "node20" });
  const module = { exports: {} };
  new Function("module", "require", "localStorage", result.outputFiles[0].text)(module, require, localStorage);
  return module.exports;
}

// District and roof bays are axis-aligned, including the two side rows.
async function lotLayout(index) {
  const { GAME_LEVELS, expandParkingLayoutToSpots } = await load("src/config/gameLevels.ts");
  const level = GAME_LEVELS[index];
  const spots = expandParkingLayoutToSpots(level);
  const boxes = new Map(spots.map(spot => {
    const size = new Vector3(spot.spotWidth ?? level.spotWidth, 1, spot.spotDepth);
    const matrix = new Matrix4().makeRotationY(spot.rotation[1]).setPosition(...spot.position);
    return [spot.id, new Box3().setFromCenterAndSize(new Vector3(), size).applyMatrix4(matrix)];
  }));
  assert.equal(boxes.size, spots.length);
  const side = level.boundary.size - (level.boundary.thickness ?? .12);
  const lot = new Box3().setFromCenterAndSize(new Vector3(), new Vector3(side, 1, side));
  return { level, boxes, lot };
}

function checkBayClearances(boxes, lot) {
  for (const [id, box] of boxes) {
    assert.ok(lot.containsBox(box), id);
    const interior = box.clone().expandByScalar(-1e-6);
    for (const [otherId, other] of boxes) {
      if (id !== otherId) assert.ok(!interior.intersectsBox(other), `${id} overlaps ${otherId}`);
    }
  }
}

test("district bays stay inside the fence and can share lines without overlapping", async () => {
  const { level, boxes, lot } = await lotLayout(0);
  assert.equal(level.districtLot, true);
  checkBayClearances(boxes, lot);
});

test("every vehicle starts beside B-1, has reversing room and fits the single target", async () => {
  const { level, boxes } = await lotLayout(0);
  const { VEHICLES } = await load("src/config/vehicles.ts");
  assert.deepEqual(level.targetSpots, ["B-1"]);
  assert.equal(level.emptySpotsCount, 1);
  const target = boxes.get("B-1");
  assert.ok(target && !level.silentEmptySpots.includes("B-1"));
  for (const id of level.silentEmptySpots) assert.ok(boxes.has(id), id);
  for (const { label, footprint } of VEHICLES) {
    const { centerX, halfLength, halfWidth } = footprint;
    const spawn = new Box3()
      .setFromCenterAndSize(new Vector3(centerX, 0, 0), new Vector3(2 * halfLength, 0, 2 * halfWidth))
      .applyMatrix4(new Matrix4().makeRotationY(level.initialRotY).setPosition(...level.initialPos));
    assert.ok(!target.intersectsBox(spawn), label);
    const parked = spawn.clone().translate(target.getCenter(new Vector3()).sub(spawn.getCenter(new Vector3())));
    assert.ok(target.containsBox(parked), label);
    // Reserve a full car length behind both positions. Parked models are bounded by their bays.
    const maneuver = spawn.union(parked);
    maneuver.max.z += 2 * halfLength;
    for (const [id, box] of boxes) {
      if (box === target || level.silentEmptySpots.includes(id)) continue;
      assert.ok(!maneuver.intersectsBox(box), `${label} blocked by ${id}`);
    }
  }
});

test("seven campaign layouts have unique bays, marked goals and room for every vehicle", async () => {
  const { GAME_LEVELS, expandParkingLayoutToSpots, isScenicLot } = await load("src/config/gameLevels.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  const { wallZones } = await load("src/config/drivingChallenges.ts");
  const { hitsBarrier } = await load("src/config/parkingCollision.ts");
  assert.deepEqual(GAME_LEVELS.map(level => level.districtLot ? "district" : level.theme),
    ["district", "coast", "desert", "garage", "roof", "iceland", "carrier"]);
  for (const [i, level] of GAME_LEVELS.entries()) {
    assert.equal(level.id, i+1);
    assert.ok(isScenicLot(level));
    const spots = expandParkingLayoutToSpots(level);
    const ids = new Set(spots.map(s => s.id));
    assert.equal(ids.size, spots.length);
    const marked = new Set(level.targetSpots);
    assert.equal(marked.size, level.emptySpotsCount);
    for (const id of level.silentEmptySpots ?? []) assert.ok(ids.has(id) && !marked.has(id), id);
    const walls = wallZones(level);
    for (const id of marked) {
      const spot = spots.find(s => s.id === id);
      assert.ok(spot, id);
      const [x,,z] = spot.position;
      const yaw = spot.rotation[1] + Math.PI/2;
      for (const { label, footprint } of VEHICLES) {
        assert.ok(footprint.halfWidth*2 < (spot.spotWidth ?? level.spotWidth), label);
        assert.ok(footprint.halfLength*2 < spot.spotDepth, label);
        assert.ok(!hitsBarrier(x, z, yaw, footprint, Infinity, walls), id);
      }
    }
  }
});

test("roof crane warns, blocks the entrance, then clears the approach to R-1", async () => {
  const { level, boxes, lot } = await lotLayout(4);
  const { hitsBarrier } = await load("src/config/parkingCollision.ts");
  const { roofBarriers, siteStripZ, hoistX, craneEvent } = await load("src/config/roofLayout.ts");
  const { wallZones } = await load("src/config/drivingChallenges.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  checkBayClearances(boxes, lot);
  assert.deepEqual(level.targetSpots, ["R-1"]);
  assert.ok(craneEvent(0).warning && !craneEvent(0).zone);
  assert.ok(craneEvent(4).zone && craneEvent(4).warning);
  assert.equal(craneEvent(8).zone, null);
  assert.deepEqual(craneEvent(18), craneEvent(4));
  const edge = (level.boundary.size - level.boundary.thickness) / 2;
  const zones = [...roofBarriers, ...wallZones(level)];
  for (const { footprint, label } of VEHICLES) {
    const blocked = (x, z, yaw=0) => hitsBarrier(x,z,yaw,footprint,edge,zones);
    const [start,,z] = level.initialPos;
    for (let x=start; x<=-3; x+=.05) assert.ok(!blocked(x,z), label);
    for (let i=0; i<140; i++) {
      const { zone } = craneEvent(i/10);
      if (zone) assert.ok(!hitsBarrier(start,z,0,footprint,edge,[zone]), label);
    }
    assert.ok(hitsBarrier(hoistX,z,0,footprint,edge,[craneEvent(4).zone]));
    assert.ok(blocked(0,siteStripZ-1,Math.PI/4), "lift shaft");
    assert.ok(blocked(-5,-9), "cabin");
    assert.ok(blocked(9,-8), "materials");
    assert.ok(blocked(0,edge-.45), "perimeter");
    const target = boxes.get("R-1").getCenter(new Vector3());
    assert.ok(!blocked(target.x,target.z), "target");
  }
});

test("inner hoist warns before crossing the lane, leaving a safe wait between both cranes", async () => {
  const { level, boxes } = await lotLayout(4);
  const { hitsBarrier } = await load("src/config/parkingCollision.ts");
  const { innerCraneEvent, innerHoistX, craneEvent } = await load("src/config/roofLayout.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  assert.equal(level.silentEmptySpots?.length ?? 0, 0);
  assert.equal(boxes.size, 12);
  assert.ok(!level.propObstacles.some(p => p.kind === "dianpingche"));
  assert.ok(innerCraneEvent(6.3).warning && !innerCraneEvent(6.3).zone);
  assert.ok(innerCraneEvent(10).zone && innerCraneEvent(10).warning);
  assert.deepEqual(innerCraneEvent(24), innerCraneEvent(10));
  assert.equal(innerCraneEvent(14).zone, null);
  const right = boxes.get("R-1").min.x, left = boxes.get("TL-3").max.x;
  assert.ok(Math.abs(right-left-2.68) < 1e-6);
  for (let tick = 0; tick < 140; tick++) {
    const t = tick / 10;
    const active = [craneEvent(t).zone, innerCraneEvent(t).zone].filter(Boolean);
    if (!active.length) continue;
    assert.equal(active.length, 1);
    for (const { footprint, label } of VEHICLES) {
      assert.ok(!hitsBarrier(-3.18,0,0,footprint,Infinity,active),label);
      if (t === 10) {
        // No room to wait on either side of the load in the narrowed aisle.
        for (let x = left+footprint.halfWidth; x <= right-footprint.halfWidth; x+=.02) {
          assert.ok(hitsBarrier(x,0,Math.PI/2,footprint,Infinity,active),label);
        }
        assert.ok(hitsBarrier(innerHoistX,0,0,footprint,Infinity,active),label);
      }
    }
    for (const [x0,x1,z0,z1] of active) {
      const load = new Box3(new Vector3(x0,0,z0), new Vector3(x1,1,z1));
      for (const [id, bay] of boxes) assert.ok(!load.intersectsBox(bay),id);
    }
  }
});

test("either hoist stops on contact, keeps its pose and resumes independently when clear", async () => {
  const { createHoists, advanceHoist } = await load("src/config/roofLayout.ts");
  const { hitsBarrier, barrierDepth } = await load("src/config/parkingCollision.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  for (const { footprint } of VEHICLES) for (const i of [0,1]) {
    const pair = createHoists(), load = pair[i], other = pair[1-i];
    const t = i ? 10 : 4;
    const x = load.sample(t).zone[0] - footprint.halfLength - footprint.centerX + .02;
    const touching = zone => hitsBarrier(x,0,0,footprint,Infinity,[zone]);
    for (const h of pair) advanceHoist(h,t,touching);
    const pose = structuredClone(load.pose);
    const depth = dx => barrierDepth(x+dx,0,0,footprint,Infinity,[pose.zone]);
    assert.ok(depth(.1) > depth(0) && depth(0) > 0 && depth(-.1) < 0);
    for (const h of pair) advanceHoist(h,2,touching);
    assert.ok(load.stopped && !other.stopped);
    assert.deepEqual(load.pose,pose);
    assert.equal(load.elapsed,t);
    assert.equal(other.elapsed,t+2);
    advanceHoist(load,.02,()=>false);
    assert.ok(!load.stopped);
    assert.deepEqual(load.pose,load.sample(t+.02));
  }
});

test("roof weather starts clear at night, allows local changes and restores saved preferences", async () => {
  const previous = { period: "day", rain: true };
  let saved = JSON.stringify(previous);
  const { useDrivingEnvironment, enterSceneWeather, getLighting } = await load("src/config/drivingEnvironment.ts", {
    getItem: () => saved,
    setItem: (_, value) => { saved = value; },
  });
  const weather = () => {
    const { period, rain } = useDrivingEnvironment.getState();
    return { period, rain };
  };
  const { setPeriod, setRain } = useDrivingEnvironment.getState();
  const leave = enterSceneWeather("night");
  assert.deepEqual(weather(), { period: "night", rain: false });
  assert.deepEqual(JSON.parse(saved), previous);
  for (const period of ["night", "day", "dusk", "dawn"]) {
    setPeriod(period);
    setRain(false);
    const clear = getLighting(weather(), "roof");
    setRain(true);
    const wet = getLighting(weather(), "roof");
    assert.deepEqual(weather(), { period, rain: true });
    assert.ok(wet.distance < clear.distance && wet.power < clear.power);
    assert.deepEqual(JSON.parse(saved), previous);
  }
  setRain(false);
  leave();
  assert.deepEqual(weather(), previous);
  setPeriod("dusk");
  assert.deepEqual(JSON.parse(saved), { period: "dusk", rain: true });
});

test("environment survives reload and falls back safely when storage is blocked or corrupt", async () => {
  let data = '{"period":"invalid","rain":true}';
  const storage = {
    getItem: () => data,
    setItem: (_, value) => { data = value; },
  };
  const loadStore = async () => (await load("src/config/drivingEnvironment.ts", storage)).useDrivingEnvironment;
  const initial = await loadStore();
  assert.equal(initial.getState().period, "dusk");
  assert.equal(initial.getState().rain, false);
  initial.getState().setPeriod("night");
  initial.getState().setRain(true);
  const restored = await loadStore();
  assert.equal(restored.getState().period, "night");
  assert.equal(restored.getState().rain, true);
  storage.getItem = storage.setItem = () => { throw Error("blocked"); };
  const temporary = await loadStore();
  temporary.getState().setRain(true);
  assert.equal(temporary.getState().rain, true);
  assert.equal(temporary.getState().period, "dusk");
});

test("all four times have distinct skies and rain reduces sun and visibility", async () => {
  const { getLighting } = await load("src/config/drivingEnvironment.ts");
  const skies = new Set();
  for (const period of ["dawn", "day", "dusk", "night"]) {
    const clear = getLighting({ period, rain: false });
    const wet = getLighting({ period, rain: true });
    skies.add(clear.sky);
    assert.ok(wet.power < clear.power && wet.power > 0);
    assert.ok(wet.distance < clear.distance);
    assert.deepEqual(getLighting({ period, rain: false }), clear);
  }
  assert.equal(skies.size, 4);
});

test("rain shelter respects custom rotations, roof height, overlapping roofs and level changes", async () => {
  const { roofMask, updateRainShelter } = await load("src/components/parking/rainShelter.ts");
  const { data, width } = roofMask.value.image;
  const pixel = v => Math.floor((v / 64 + .5) * width);
  const height = (x, z) => data[pixel(z) * width + pixel(x)] * 16 / 255;
  updateRainShelter({
    carports: [{ position: [0, 0, 0], width: 2, depth: 2, height: 2.5 }],
    facilities: [
      { kind: "carport", position: [0, 0, 0], rotationY: Math.PI / 2, width: 6, depth: 2 },
      { kind: "fence", position: [10, 0, 0], width: 8 },
    ],
  });
  assert.ok(Math.abs(height(0, 0) - 2.5) < .05);
  assert.ok(Math.abs(height(0, 3) - 1.5) < .05);
  assert.equal(height(3, 0), 0);
  assert.equal(height(10, 0), 0);
  updateRainShelter({});
  assert.ok(data.every(value => !value));
});

test("lights keep the same beam count while braking, reversing and turning", async () => {
  const { createVehicleLights } = await load("src/components/vehicleLights.ts");
  const scene = new Group();
  for (const name of ["dadeng", "Car_backlight"]) {
    const mesh = new Mesh(new BoxGeometry(.1, .2, .8), new MeshStandardMaterial());
    mesh.material.name = name;
    mesh.position.set(name === "dadeng" ? 1 : -1, .42, 0);
    scene.add(mesh);
  }
  const { beams, update } = createVehicleLights(scene);
  const shader = { uniforms: {}, vertexShader: "", fragmentShader: "" };
  scene.children[0].material.onBeforeCompile(shader);
  const signals = shader.uniforms.lampSignals.value;
  const keys = { w: false, s: false, a: false, d: false };
  update(keys, 0, false, .01);
  const day = signals.clone();
  update({ ...keys, a: true, s: true }, .1, true, .01);
  assert.ok(signals.x > day.x && signals.y > day.y);
  assert.equal(signals.z, 0);
  assert.equal(signals.w, -1);
  update({ ...keys, a: true, s: true }, -.1, true, .4);
  assert.equal(signals.z, 1);
  assert.equal(signals.w, 0);
  assert.equal(beams.children.filter(light => light.isSpotLight && light.intensity > 0).length, 3);
  update(keys, 0, false, .01);
  assert.deepEqual(signals, day);
});

test("audio mix is clamped, stored separately and survives blocked storage", async () => {
  let saved = '{"music":-1,"effects":3,"classic":"no","muted":true}';
  const storage = {
    getItem: key => key === "parking.audio.v1" ? saved : null,
    setItem: (key, value) => { assert.equal(key, "parking.audio.v1"); saved = value; },
  };
  const loadMix = async () => (await load("src/audio/settings.ts", storage)).useAudioSettings;
  const mix = await loadMix();
  assert.equal(mix.getState().music, 0);
  assert.equal(mix.getState().effects, 1);
  assert.equal(mix.getState().classic, false);
  mix.setState({ music: .42, classic: true });
  const restored = await loadMix();
  assert.equal(restored.getState().music, .42);
  assert.equal(restored.getState().muted, true);
  assert.equal(restored.getState().classic, true);
  storage.setItem = storage.getItem = () => { throw new Error("denied"); };
  const offline = await loadMix();
  offline.setState({ muted: true });
  assert.equal(offline.getState().muted, true);
});

test("cabin rain follows the shelter field and clears outside the roof", async () => {
  const { updateRainShelter, isSheltered } = await load("src/components/parking/rainShelter.ts");
  updateRainShelter({ carports: [{ position: [0, 0, -3.7], width: 7.2, depth: 3.4, height: 2.25 }] });
  assert.equal(isSheltered(0, 0, -3.7), true);
  assert.equal(isSheltered(0, 2.3, -3.7), false);
  assert.equal(isSheltered(0, 0, 0), false);
  updateRainShelter();
  assert.equal(isSheltered(0, 0, -3.7), false);
});

test("vehicle sound events are delivered once and unsubscribe on teardown", async () => {
  const { listenToVehicle, soundEvent } = await load("src/audio/events.ts");
  const events = [];
  const remove = listenToVehicle(event => events.push(event));
  const contact = { type: "contact", speed: .23, surface: "fence" };
  soundEvent(contact);
  remove();
  soundEvent(contact);
  assert.deepEqual(events, [contact]);
});

test("reverse camera warms up for 650 ms and stays live for 8 seconds after leaving R", async () => {
  const { createCameraSwitch } = await load("src/components/parking/cockpitState.ts");
  const update = createCameraSwitch();
  assert.equal(update(false, 0).mode, "home");
  assert.equal(update(true, 100).mode, "loading");
  assert.equal(update(true, 425).progress, .5);
  assert.equal(update(true, 749).mode, "loading");
  assert.equal(update(true, 750).mode, "live");
  assert.equal(update(false, 800).mode, "hold");
  assert.equal(update(false, 8799).mode, "hold");
  assert.equal(update(false, 8800).mode, "home");
});

test("braking, quick taps, gear changes and cabin remounts avoid stale reverse frames", async () => {
  const { createCameraSwitch, drivingReadout } = await load("src/components/parking/cockpitState.ts");
  const update = createCameraSwitch();
  const s = { w: false, s: true };
  assert.equal(drivingReadout(.09, s).gear, "D");
  assert.equal(drivingReadout(0, s).gear, "R");
  assert.equal(drivingReadout(0, { ...s, w: true }).gear, "P");
  assert.equal(drivingReadout(-.09, s).kmh, 14);
  assert.equal(update(true, 50).mode, "loading");
  assert.equal(update(false, 200).mode, "home");
  assert.equal(update(true, 750).mode, "loading");
  assert.equal(update(true, 1400).mode, "live");
  assert.equal(update(false, 1420).mode, "hold");
  assert.equal(update(true, 1550).mode, "live");
  assert.equal(createCameraSwitch()(false, 1600).mode, "home");
});

test("manual 360 view counts eight idle seconds and restarts the clock after reversing", async () => {
  const { createCameraSwitch } = await load("src/components/parking/cockpitState.ts");
  const update = createCameraSwitch();
  assert.equal(update(false, 0, "open").mode, "loading");
  assert.equal(update(false, 650).mode, "hold");
  assert.equal(update(false, 4650).progress, .5);
  assert.equal(update(true, 8649).mode, "live");
  assert.equal(update(true, 19000).mode, "live");
  assert.equal(update(false, 20000).progress, 1);
  assert.equal(update(false, 27999).mode, "hold");
  assert.equal(update(false, 28000).mode, "home");
});

test("close cancels warm-up and prevents reopening until the next R or manual tap", async () => {
  const { createCameraSwitch } = await load("src/components/parking/cockpitState.ts");
  const update = createCameraSwitch();
  assert.equal(update(false, 0, "expand").mode, "map");
  assert.equal(update(false, 25, "close").mode, "home");
  assert.equal(update(true, 100).mode, "loading");
  assert.equal(update(true, 120, "close").mode, "home");
  assert.equal(update(true, 890).mode, "home");
  assert.equal(update(true, 1100, "open").mode, "loading");
  assert.equal(update(true, 1750).mode, "live");
  assert.equal(update(true, 1800, "close").mode, "home");
  assert.equal(update(true, 1900).mode, "home");
  assert.equal(update(false, 2000).mode, "home");
  assert.equal(update(true, 2100).mode, "loading");
});

test("cockpit hit areas match the three cards, dock and close button", async () => {
  const { actionAt } = await load("src/components/parking/cockpitState.ts");
  assert.equal(actionAt("home",500,180),"open");
  assert.equal(actionAt("home",500,367),"open");
  assert.equal(actionAt("home",317,190),"expand");
  assert.equal(actionAt("home",95,185),"switchTrack");
  assert.equal(actionAt("home",95,368),"music");
  assert.equal(actionAt("home",30,34),undefined);
  for (const mode of ["live","hold","loading","map"]) {
    assert.equal(actionAt(mode,72,28),"close");
    assert.equal(actionAt(mode,490,184),undefined);
  }
});

test("steering wheel follows front wheels without moving the column or changing cached geometry", async () => {
  const { createSteeringWheel } = await load("src/components/steeringWheel.ts");
  const { BufferGeometry, Float32BufferAttribute } = require("three");
  for (const [id, center] of [
    ["xiaomi su7-action3", [.545,.612,-.4514]],
    ["su7U2", [.5416,.6488,-.4527]],
    ["xiaomi-yu7", [.18252,.33046,-.18712]],
  ]) {
    const body = new Group();
    body.name = "carbodyParent";
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute([
      0,0,0, .01,0,0, 0,.02,0,
      0,.01,.03, .01,0,.04, 0,-.30,0,
    ], 3));
    geometry.setIndex([0,1,2,3,4,5]);
    const mesh = new Mesh(geometry, new MeshStandardMaterial());
    mesh.material.name = "YU7_INT_SW";
    mesh.position.set(...center);
    body.add(mesh);
    const wheel = createSteeringWheel(body,id);
    const pivot = body.getObjectByName("cockpit-steering-wheel");
    assert.deepEqual([...mesh.geometry.index.array],[3,4,5]);
    assert.deepEqual([...pivot.children[0].geometry.index.array],[0,1,2]);
    const up = new Vector3(0,1,0);
    wheel.update(.52,.52,1/60);
    assert.ok(up.clone().applyQuaternion(pivot.quaternion).z < -.76);
    for (let i=0; i<90; i++) wheel.update(-.52,.52,1/60);
    assert.ok(up.clone().applyQuaternion(pivot.quaternion).z > .76);
    for (let i=0; i<60; i++) wheel.update(0,.52,1/60);
    assert.equal(pivot.quaternion.w, 1);
    wheel.dispose();
    assert.equal(mesh.geometry, geometry);
    assert.equal(body.children.length, 1);
    assert.deepEqual([...geometry.index.array], [0,1,2,3,4,5]);
  }
});

test("cockpit steering stays centred, rate limited and consistent across frame rates", async () => {
  const { createWheelMotion } = await load("src/components/steeringWheel.ts");
  const lock = 2*Math.PI/3;
  for (const hz of [30,60,120]) {
    const motion = createWheelMotion();
    const dt = 1/hz;
    let previous = motion(1,dt);
    assert.equal(previous,lock);
    for (let i=1; i<=hz; i++) {
      const next = motion(Math.pow(.9,60*i*dt),dt);
      assert.ok(next <= previous && next >= 0);
      assert.ok(previous-next <= Math.PI*1.8*dt+1e-8);
      previous = next;
    }
    assert.ok(previous < .01);
    for (let i=0; i<hz; i++) previous = motion(0,dt);
    assert.equal(previous,0);
  }
});

test("desert keeps the four parallel bays and alternates dust gusts with clear driving", async () => {
  const { level, boxes, lot } = await lotLayout(2);
  const { sandGust } = await load("src/config/drivingChallenges.ts");
  checkBayClearances(boxes,lot);
  assert.deepEqual(level.targetSpots, ["A-3"]);
  assert.equal(boxes.size, 12);
  for (const side of ["W","E"]) {
    for (let i=1;i<=4;i++) assert.ok(boxes.has(`${side}-${i}`));
  }
  assert.equal(level.silentEmptySpots?.length ?? 0, 0);
  const size = boxes.get("A-3").getSize(new Vector3());
  assert.ok(size.x > 3 && size.z < 1.4);
  assert.equal(sandGust(0), 0);
  assert.ok(sandGust(4) > 0 && sandGust(4) < sandGust(6));
  assert.equal(sandGust(6), 1);
  for (let t=5.5;t<=8;t+=.1) assert.equal(sandGust(t),1);
  assert.ok(sandGust(10) < sandGust(9));
  assert.equal(sandGust(11), 0);
  assert.equal(sandGust(28), sandGust(6));
});

test("desert light and material variants leave the city defaults intact", async () => {
  const { getLighting } = await load("src/config/drivingEnvironment.ts");
  const dry = { period: "dusk", rain: false };
  const desert = getLighting(dry, "desert");
  assert.notDeepEqual(desert.sun, getLighting(dry).sun);
  assert.ok(getLighting({ ...dry, rain: true }, "desert").distance < desert.distance);
  assert.deepEqual(getLighting(dry, "city"), getLighting(dry));
  const { getParkingAsphaltMaterial } = await load("src/components/parking/parkingAsphalt.ts");
  const sand = getParkingAsphaltMaterial(true);
  const city = getParkingAsphaltMaterial();
  assert.notEqual(sand.customProgramCacheKey(), city.customProgramCacheKey());
  assert.equal(sand.map, city.map);
  assert.equal(sand.normalMap, city.normalMap);
  assert.equal(sand, getParkingAsphaltMaterial(true));
});

test("coast bays meet at 45 degrees and only nose-in parking faces the sea", async () => {
  const { GAME_LEVELS, expandParkingLayoutToSpots } = await load("src/config/gameLevels.ts");
  const { headingMatches } = await load("src/config/drivingChallenges.ts");
  const level = GAME_LEVELS[1];
  const row = expandParkingLayoutToSpots(level).filter(s => s.id.startsWith("S-"));
  assert.deepEqual(level.targetSpots, ["S-3"]);
  assert.equal(row.length, 6);
  // Project onto each bay's local transverse axis. World AABBs overlap by design.
  for (const [i, spot] of row.entries()) {
    const yaw = spot.rotation[1];
    assert.equal(yaw, -Math.PI/4);
    if (i) {
      const pitch = (spot.position[0]-row[i-1].position[0]) * Math.cos(yaw);
      assert.ok(Math.abs(pitch-spot.spotWidth) < 1e-6);
    }
    assert.ok(headingMatches(yaw+Math.PI/2,level.goalHeading));
    assert.ok(!headingMatches(yaw-Math.PI/2,level.goalHeading));
    assert.ok(headingMatches(yaw-Math.PI/2));
  }
});

test("coast whale embeds its painted skin, weighted skeleton and swimming clip", async () => {
  const glb = await readFile("public/models/coast/blue-whale.glb");
  const asset = JSON.parse(glb.toString("utf8",20,20+glb.readUInt32LE(12)));
  const body = asset.nodes.find(n => n.skin !== undefined);
  const { attributes, material } = asset.meshes[body.mesh].primitives[0];
  assert.ok(attributes.WEIGHTS_0 != null && attributes.JOINTS_0 != null);
  const skin = asset.skins[body.skin];
  for (const name of ["locator4", "locator5", "locator6"]) {
    assert.ok(skin.joints.some(i => asset.nodes[i].name === name), name);
  }
  assert.ok(asset.animations[0].channels.some(c =>
    c.target.path === "rotation" && skin.joints.includes(c.target.node)));
  const texture = asset.materials[material].pbrMetallicRoughness.baseColorTexture.index;
  assert.ok(asset.images[asset.textures[texture].source].bufferView != null);
});

test("whale breaches offshore, banks and returns below the waves before the shot ends", async () => {
  const { breachPose, WHALE_Z, TAKEOFF, APEX, LANDING, BREACH_SECONDS, SPLASH_X } =
    await load("src/config/coastBreach.ts");
  const { getLighting } = await load("src/config/drivingEnvironment.ts");
  assert.ok(WHALE_Z < -40 && Math.abs(WHALE_Z) < getLighting({period:"day",rain:true},"coast").distance);
  const start = breachPose(TAKEOFF), top = breachPose(APEX), end = breachPose(LANDING);
  assert.ok(start.y < 0 && top.y > end.y && top.y > 0);
  assert.ok(start.pitch > top.pitch && top.pitch > 0 && end.pitch < 0);
  assert.ok(start.roll > top.roll && top.roll > end.roll);
  assert.ok(start.stroke < top.stroke && top.stroke < end.stroke);
  assert.ok(Math.abs(end.x-SPLASH_X) < .25);
  assert.ok(breachPose(BREACH_SECONDS).y < -5);
});

test("whale arches before the tail lifts and slows down through water contact", async () => {
  const { breachPose, NOSE_ENTRY, LANDING, TAIL_ENTRY } = await load("src/config/coastBreach.ts");
  const arch = breachPose(2.63);
  assert.ok(arch.pitch < 0 && arch.back < 0 && arch.tail < 0);
  const lift = breachPose(NOSE_ENTRY);
  assert.ok(lift.back > 0 && lift.tail < 0 && lift.flukes < 0);
  const follow = breachPose(LANDING + .1);
  assert.ok(follow.back > 0 && follow.tail > 0 && follow.flukes < 0);
  assert.ok(breachPose(TAIL_ENTRY).flukes > 0);
  const speed = t => (breachPose(t+.01).x - breachPose(t).x) / .01;
  assert.ok(speed(NOSE_ENTRY) > speed(TAIL_ENTRY) && speed(TAIL_ENTRY) > 0);
});

test("coast weather follows the shared day cycle and trees stay outside the drivable lot", async () => {
  const { getLighting } = await load("src/config/drivingEnvironment.ts");
  const { trees } = await load("src/components/parking/coast/treeLayout.ts");
  for (const [x,z] of trees) assert.ok(Math.max(Math.abs(x),Math.abs(z)) > 11.7);
  for (const period of ["dawn","day","dusk","night"]) {
    const clear = getLighting({ period, rain: false }, "coast");
    const wet = getLighting({ period, rain: true }, "coast");
    assert.ok(clear.distance > 60 && wet.distance < clear.distance);
    assert.ok(clear.power > wet.power);
  }
});

test("coast arcs preserve the cropped source aspect and meet without vertical steps", async () => {
  const { makeArcs } = await load("src/components/parking/coast/backdropGeometry.ts");
  const geo = makeArcs();
  const { position: p, uv } = geo.attributes;
  const point = i => new Vector3().fromBufferAttribute(p, i);
  for (let i = 0; i < p.count - 2; i += 2) {
    const a = point(i), b = point(i+2);
    // Consecutive strips at different radii are not connected.
    if (Math.abs(Math.hypot(a.x,a.z) - Math.hypot(b.x,b.z)) > .001) continue;
    const width = Math.hypot(a.x-b.x, a.z-b.z);
    if (width < 1e-5) {
      assert.ok(a.distanceTo(b) < 1e-5);
      assert.equal(uv.getX(i), uv.getX(i+2));
      continue;
    }
    const town = uv.getY(i) > 384/864;
    const pixelsX = 3061 * Math.abs(uv.getX(i)-uv.getX(i+2));
    const pixelsY = 864 * (uv.getY(i+1)-uv.getY(i)) * (town ? 700/480 : 577/384);
    const ratio = (width / pixelsX) / ((p.getY(i+1)-a.y) / pixelsY);
    assert.ok(Math.abs(ratio-1) < .001, 'unequal horizontal and vertical scale');
  }
  geo.dispose();
});

test("deck launch is progress-triggered, with a six second warning and a 22 second cycle", async () => {
  const { flightEvent, deckNotice, deckRoll, deckDrift, launchTriggerZ } = await load("src/config/drivingChallenges.ts");
  assert.equal(flightEvent(null).phase,"idle");
  assert.equal(flightEvent(null).zone,null);
  assert.ok(launchTriggerZ < 12 && launchTriggerZ > 8);
  for (let i=0;i<6;i++) {
    const f = flightEvent(i);
    assert.equal(f.phase,"warning");
    assert.equal(f.seconds,6-i);
    assert.ok(f.closed && !f.zone);
    assert.match(deckNotice(f,true,1),/^safe/);
    assert.match(deckNotice(f,false,1),/^warning/);
  }
  assert.equal(flightEvent(6).phase,"passing");
  assert.ok(flightEvent(6).z > 18 && flightEvent(9).z < -40);
  assert.ok(flightEvent(9.5).y > 1 && !flightEvent(9.5).zone);
  assert.equal(flightEvent(10).phase,"clear");
  assert.equal(flightEvent(10).seconds,18);
  assert.deepEqual(flightEvent(22),flightEvent(0));
  assert.ok(deckRoll(1)*deckRoll(5) < 0);
  assert.ok(deckDrift(1,.2)*deckDrift(5,.2) < 0);
  assert.equal(Math.abs(deckDrift(1,0)), 0);
});

test("deck has one through lane, separated refuges and one tight reverse parallel bay", async () => {
  const { GAME_LEVELS, expandParkingLayoutToSpots } = await load("src/config/gameLevels.ts");
  const { hitsBarrier } = await load("src/config/parkingCollision.ts");
  const { carrierBarriers, jetRows, refuges, runwayHalfWidth, deckEdge } = await load("src/config/carrierLayout.ts");
  const { flightEvent, runwayStrip } = await load("src/config/drivingChallenges.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  const level = GAME_LEVELS[6];
  const spots = expandParkingLayoutToSpots(level);
  assert.deepEqual(level.targetSpots, ["B-3"]);
  assert.ok(level.reverseEntry && level.goalHeading === Math.PI/2);
  assert.equal(level.silentEmptySpots?.length ?? 0,0);
  assert.equal(spots.length,10);
  const [tx,,tz] = spots.find(s => s.id === "B-3").position;
  assert.ok(tx < 0 && level.spotWidth <= 1.18 && level.spotDepth <= 3);
  assert.ok(deckEdge - runwayHalfWidth <= 2);
  assert.equal(refuges.length,4);
  for (const { footprint, label } of VEHICLES) {
    const blocked = (x,z,yaw=Math.PI/2) => hitsBarrier(x,z,yaw,footprint,Infinity,carrierBarriers);
    const [x,,z] = level.initialPos;
    for (let u=x; u>=0; u-=.05) assert.ok(!blocked(u,z,level.initialRotY), label);
    for (let v=z; v>=tz-5; v-=.05) assert.ok(!blocked(0,v), label);
    assert.ok(!blocked(tx,tz), label);
    for (const side of [-1,1]) {
      const safeX = side*(runwayHalfWidth+deckEdge)/2;
      for (const row of jetRows) {
        for (let u=runwayHalfWidth;u<=deckEdge;u+=.05) assert.ok(blocked(u*side,row),label);
      }
      for (const gap of refuges) {
        assert.ok(!blocked(safeX,gap) && blocked(safeX,gap,0),label);
        assert.ok(!hitsBarrier(safeX,gap,Math.PI/2,footprint,Infinity,[runwayStrip]));
        assert.ok(hitsBarrier(safeX,gap,Math.PI/4,footprint,Infinity,[runwayStrip]));
      }
    }
    for (const v of [...refuges,tz]) {
      const { zone } = flightEvent(6+Math.sqrt((42-v)/10));
      assert.ok(hitsBarrier(0,v,Math.PI/2,footprint,Infinity,[zone]));
      assert.ok(!hitsBarrier(tx,v,Math.PI/2,footprint,Infinity,[zone]));
      assert.ok(hitsBarrier(tx,v,Math.PI/2+.28,footprint,Infinity,[zone]));
    }
  }
});

test("deck rails follow three sides of each refuge and allow a shunt back onto the runway", async () => {
  const { deckStops, carrierBarriers, refuges, runwayHalfWidth, deckEdge, refugeHalfLength } =
    await load("src/config/carrierLayout.ts");
  const { hitsBarrier } = await load("src/config/parkingCollision.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  const railAt = (x,z) => deckStops.some(([l,r,b,f]) => l<=x && x<=r && b<=z && z<=f);
  for (const side of [-1,1]) for (const gap of refuges) {
    const lip = side*(runwayHalfWidth+.05);
    assert.ok(!railAt(lip,gap) && railAt(side*(deckEdge+.05),gap));
    for (const sign of [-1,1]) {
      const end = gap+sign*(refugeHalfLength+.05);
      for (let x=runwayHalfWidth+.05;x<deckEdge;x+=.1) assert.ok(railAt(side*x,end));
      assert.ok(railAt(lip,end+sign*.6));
    }
    // Full-lock S turns in and out, with a straight reverse between them.
    for (const { wheelbase, footprint, label } of VEHICLES) {
      const check = (x,z,angle) => assert.ok(!hitsBarrier(side*x,gap+footprint.centerX+z,
        Math.PI/2-side*angle,footprint,Infinity,carrierBarriers), label);
      const radius = wheelbase/Math.tan(.52), offset = 3.77, shunt = .875;
      const angle = Math.acos(1-offset/(2*radius));
      for (let i=0;i<=50;i++) {
        const u = angle*i/50, dx = radius*(1-Math.cos(u)), dz = radius*Math.sin(u);
        for (const sign of [-1,1]) {
          check(offset-dx,sign*(dz-shunt),sign*u);
          check(dx,sign*(2*radius*Math.sin(angle)-dz-shunt),sign*u);
        }
        check(offset,shunt*(i/25-1),0);
      }
    }
  }
});

test("carrier dusk does not overwrite weather selected outside the level", async () => {
  const { enterSceneWeather, useDrivingEnvironment, getLighting } = await load("src/config/drivingEnvironment.ts");
  const state = useDrivingEnvironment.getState;
  state().setPeriod("day");
  state().setRain(true);
  const leave = enterSceneWeather("dusk");
  assert.equal(state().period, "dusk");
  assert.equal(state().rain, false);
  state().setPeriod("night");
  assert.ok(getLighting(state(), "carrier").distance > 100);
  leave();
  assert.equal(state().period, "day");
  assert.equal(state().rain, true);
});

for (const [index, theme, targets, zones] of [
  [5, "iceland", ["A-4","A-5"], "snowRails"],
  [3, "garage", ["A-6"], "garageBarriers"],
]) {
  test(`${theme} keeps the approach and marked bays clear of parked vehicles`, async () => {
    const { GAME_LEVELS, expandParkingLayoutToSpots } = await load("src/config/gameLevels.ts");
    const { hitsBarrier } = await load("src/config/parkingCollision.ts");
    const { wallZones } = await load("src/config/drivingChallenges.ts");
    const northern = await load("src/config/northernLots.ts");
    const { VEHICLES } = await load("src/config/vehicles.ts");
    const level = GAME_LEVELS[index];
    const barriers = [...northern[zones], ...wallZones(level)];
    assert.deepEqual(level.targetSpots, targets);
    const spots = expandParkingLayoutToSpots(level);
    if (theme === "garage") {
      assert.equal(level.silentEmptySpots?.length ?? 0, 0);
      assert.equal(spots.length, 24);
      const b1x = spots.find(s=>s.id === "B-1").position[0];
      const a6x = spots.find(s=>s.id === "A-6").position[0];
      assert.ok(Math.abs(b1x - a6x) < .2);
    }
    for (const spot of spots) {
      if (targets.includes(spot.id) || level.silentEmptySpots?.includes(spot.id)) continue;
      const [x,,z] = spot.position;
      const halfWidth = (spot.spotWidth ?? level.spotWidth)/2;
      const halfDepth = spot.spotDepth/2;
      const side = Math.abs(Math.sin(spot.rotation[1])) > .5;
      const w = side ? halfDepth : halfWidth, d = side ? halfWidth : halfDepth;
      barriers.push([x-w,x+w,z-d,z+d]);
    }
    for (const { footprint, label } of VEHICLES) {
      const blocked = (x,z,yaw=Math.PI/2) => hitsBarrier(x,z,yaw,footprint,Infinity,barriers);
      assert.ok(!blocked(level.initialPos[0],level.initialPos[2],level.initialRotY));
      for (const id of targets) {
        const [x,,z] = spots.find(spot => spot.id === id).position;
        assert.ok(!blocked(x,z), label);
      }
      if (theme === "iceland") {
        const [x,,z] = spots.find(s=>s.id === "A-6").position;
        assert.ok(blocked(x,z), "A-6 is occupied by the pickup");
        for (let v=1; v<=8; v+=.05) assert.ok(!blocked(x,v), label);
      }
      assert.ok(blocked(11.24,5.8), "end wall");
      if (theme === "garage") {
        assert.equal(level.initialRotY, Math.PI);
        const [x,,z] = spots.find(s=>s.id === "B-1").position;
        assert.ok(blocked(x,z), "B-1 blocks the shortcut opposite A-6");
        // Follow the left aisle past the junction, then back along the cross aisle.
        for (let u=0; u>=-6.45; u-=.05) assert.ok(!blocked(u,8,Math.PI), label);
        for (let v=8; v>=-2; v-=.05) assert.ok(!blocked(-6.45,v), label);
        for (let u=-5.8; u<=.7; u+=.05) assert.ok(!blocked(u,-.15,Math.PI), label);
        assert.ok(blocked(0,-8.25), "mall entrance");
        assert.ok(blocked(northern.strayCart.x,northern.strayCart.z), "shopping cart");
      }
    }
  });
}

test("garage and roof require reversing into the target, allow centring and reset after leaving", async () => {
  const { GAME_LEVELS, expandParkingLayoutToSpots } = await load("src/config/gameLevels.ts");
  const { reverseInBay } = await load("src/config/drivingChallenges.ts");
  for (const [index,goal] of [[3,-Math.PI/2],[4,Math.PI]]) {
    const level = GAME_LEVELS[index];
    assert.equal(level.reverseEntry, true);
    assert.equal(level.goalHeading, goal);
    const spot = expandParkingLayoutToSpots(level).find(s => s.id === level.targetSpots[0]);
    const [x,,z] = spot.position;
    const width = spot.spotWidth ?? level.spotWidth;
    const sample = (entered,speed,distance=0,yaw=goal) => reverseInBay(entered,
      x + distance*Math.cos(goal), z - distance*Math.sin(goal), yaw, speed, goal, spot, width, spot.spotDepth);
    assert.equal(sample(false,.04),false);
    assert.equal(sample(false,0),false);
    assert.equal(sample(false,-.04,0,goal + Math.PI),false);
    assert.equal(sample(false,-.04),true);
    assert.equal(sample(true,.02,.12),true);
    assert.equal(sample(true,0,.12),true);
    assert.equal(sample(true,.06,spot.spotDepth/2 + .01),false);
  }
});

test("ice increases stopping distance in both gears across frame rates", async () => {
  const { iceSlip, rollingSpeed } = await load("src/config/drivingChallenges.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  const distance = (initial, fps, braking, z) => {
    const step = 60/fps;
    let speed = initial, x = 0;
    for (let i=0; speed && i<fps*6; i++) {
      speed = rollingSpeed(speed, braking, iceSlip(z,speed), step);
      x += speed * VEHICLES[0].wheelRadius * step;
    }
    assert.equal(speed,0);
    return x;
  };
  assert.equal(rollingSpeed(.2,false,0,1),.2*.95);
  assert.equal(rollingSpeed(.2,true,0,1),.2*.9);
  for (const fps of [30,60,120]) {
    const coast = distance(.2,fps,false,8);
    const brake = distance(.2,fps,true,8);
    assert.ok(coast > 3.2 && coast < 3.5);
    assert.ok(brake > 1 && brake < 1.3);
    assert.equal(distance(-.2,fps,false,8),-coast);
    assert.equal(distance(-.2,fps,true,8),-brake);
    assert.ok(distance(.2,fps,false,-2) > 1.4);
    assert.ok(Math.abs(distance(-.03,fps,true,-2)) < .05);
  }
});

test("ice steering keeps turning briefly after release and responds directly at a crawl", async () => {
  const { iceSlip, iceSteering } = await load("src/config/drivingChallenges.ts");
  for (const fps of [30,60,120]) {
    let steer = .52;
    for (let i=0;i<fps/2;i++) steer = iceSteering(steer,0,iceSlip(8,.2),1/fps);
    assert.ok(steer > .06 && steer < .07);
    assert.equal(iceSteering(steer,-.2,iceSlip(8,.03),1/fps),-.2);
  }
});

test("ice retains lateral inertia at speed but recovers grip at the bays and stops drifting", async () => {
  const { iceSlip, lateralVelocity } = await load("src/config/drivingChallenges.ts");
  const slip = iceSlip(8,.2);
  assert.ok(slip > iceSlip(-2,.2));
  assert.equal(slip, iceSlip(8,-.2));
  assert.equal(iceSlip(8,.03), 0);
  const slide = lateralVelocity(0,.2,.1,slip,1/60);
  const decay = lateralVelocity(slide,.2,0,slip,1/60);
  assert.ok(slide > decay && decay > 0);
  assert.equal(lateralVelocity(slide,0,0,slip,1/60), 0);
  assert.equal(lateralVelocity(slide,.03,0,0,1/60), 0);
});
