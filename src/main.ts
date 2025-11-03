import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  MeshBuilder,
  HemisphericLight,
  WebGPUEngine,
  ImportMeshAsync,
} from "@babylonjs/core";
import "@babylonjs/loaders";

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
const engine = new WebGPUEngine(canvas);
await engine.initAsync();
const scene = new Scene(engine);

const camera = new ArcRotateCamera(
  "camera",
  Math.PI / 2,
  Math.PI / 4,
  10,
  Vector3.Zero(),
  scene
);
camera.attachControl(canvas, true);

const hemisphericLight = new HemisphericLight(
  "light",
  new Vector3(0, 1, 0),
  scene
);
hemisphericLight.intensity = 0.7;

ImportMeshAsync("/city.glb", scene);
ImportMeshAsync("/player.glb", scene);

engine.runRenderLoop(() => {
  scene.render();
});
