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
    assert.ok(!blocked(1.75,3.25), "target");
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
  assert.equal(boxes.size, 4);
  const size = boxes.get("A-3").getSize(new Vector3());
  assert.ok(size.x > 3 && size.z < 1.4);
  assert.equal(sandGust(0), 0);
  assert.ok(sandGust(4) > 0 && sandGust(4) < sandGust(6));
  assert.equal(sandGust(6), 1);
  assert.equal(sandGust(10), 0);
  assert.equal(sandGust(25), sandGust(6));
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
  assert.deepEqual(level.targetSpots, ["S-4"]);
  assert.equal(row.length, 6);
  // Project onto each bay's local transverse axis. World AABBs overlap by design.
  for (const [i, spot] of row.entries()) {
    const yaw = spot.rotation[1];
    assert.equal(yaw, Math.PI/4);
    if (i) {
      const pitch = (spot.position[0]-row[i-1].position[0]) * Math.cos(yaw);
      assert.ok(Math.abs(pitch-spot.spotWidth) < 1e-6);
    }
    assert.ok(headingMatches(yaw+Math.PI/2,level.goalHeading));
    assert.ok(!headingMatches(yaw-Math.PI/2,level.goalHeading));
    assert.ok(headingMatches(yaw-Math.PI/2));
  }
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

test("carrier crossing closes before the flight, while the waiting pad and B-4 stay safe", async () => {
  const { GAME_LEVELS, expandParkingLayoutToSpots } = await load("src/config/gameLevels.ts");
  const { hitsBarrier } = await load("src/config/parkingCollision.ts");
  const { carrierBarriers } = await load("src/config/carrierLayout.ts");
  const { wallZones, deckDrift, deckRoll, flightEvent, runwayX } = await load("src/config/drivingChallenges.ts");
  const { VEHICLES } = await load("src/config/vehicles.ts");
  const level = GAME_LEVELS[6];
  assert.deepEqual(level.targetSpots, ["B-4"]);
  assert.equal(level.spotWidth, 1.2);
  const [tx,,tz] = expandParkingLayoutToSpots(level).find(s => s.id === "B-4").position;
  const [x,,z] = level.initialPos;
  const zones = [...carrierBarriers, ...wallZones(level)];
  assert.ok(flightEvent(0).closed && flightEvent(0).warning);
  assert.ok(!flightEvent(6).closed && !flightEvent(6).zone);
  assert.ok(flightEvent(2).z > z && flightEvent(5).z < z);
  assert.ok(deckRoll(1)*deckRoll(5) < 0);
  assert.ok(deckDrift(1,.2)*deckDrift(5,.2) < 0);
  assert.equal(Math.abs(deckDrift(1,0)), 0);
  for (const { footprint, label } of VEHICLES) {
    const blocked = (u,v,yaw=level.initialRotY) => hitsBarrier(u,v,yaw,footprint,Infinity,zones);
    for (let u=x; u>=-3; u-=.05) assert.ok(!blocked(u,z), label);
    for (let v=z; v>=-24; v-=.05) assert.ok(!blocked(-3.15,v,Math.PI/2), label);
    assert.ok(!blocked(tx,tz,Math.PI/2));
    assert.ok(blocked(6.25,tz) && blocked(-6.6,tz), "deck edges");
    assert.ok(blocked(0,-73,Math.PI/2) && blocked(0,53.4,Math.PI/2), "both ends");
    let passes = false;
    for (let i=0; i<190; i++) {
      const event = flightEvent(i/10);
      if (!event.zone) continue;
      const hit = (u,v) => hitsBarrier(u,v,level.initialRotY,footprint,Infinity,[event.zone]);
      assert.ok(!hit(x,z) && !hit(tx,tz), label);
      if (hit(runwayX,z)) {
        assert.ok(event.closed);
        passes = true;
      }
    }
    assert.ok(passes);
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
  [5, "iceland", ["A-4","A-5","A-6"], "snowRails"],
  [3, "garage", ["A-6"], "garageBarriers"],
]) {
  test(`${theme} keeps the A-6 approach open and all marked bays clear`, async () => {
    const { GAME_LEVELS, expandParkingLayoutToSpots } = await load("src/config/gameLevels.ts");
    const { hitsBarrier } = await load("src/config/parkingCollision.ts");
    const { wallZones } = await load("src/config/drivingChallenges.ts");
    const northern = await load("src/config/northernLots.ts");
    const { VEHICLES } = await load("src/config/vehicles.ts");
    const level = GAME_LEVELS[index];
    const barriers = [...northern[zones], ...wallZones(level)];
    assert.deepEqual(level.targetSpots, targets);
    const spots = expandParkingLayoutToSpots(level);
    for (const spot of spots) {
      if (targets.includes(spot.id) || level.silentEmptySpots.includes(spot.id)) continue;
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
        if (id === "A-6") for (let v=z; v<=8; v+=.05) assert.ok(!blocked(x,v), label);
      }
      assert.ok(blocked(11.24,5.8), "end wall");
      if (theme === "garage") {
        assert.ok(blocked(0,-8.25), "mall entrance");
        assert.ok(blocked(northern.strayCart.x,northern.strayCart.z), "shopping cart");
      }
    }
  });
}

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
