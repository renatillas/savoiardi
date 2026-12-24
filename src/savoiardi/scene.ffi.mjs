import * as THREE from "three";
import {
  option_from_nullable,
  result_from_nullable,
  vec3_from_three,
} from "../savoiardi.ffi.mjs";
import { Hit$Hit } from "./scene.mjs";
export { identity } from "../savoiardi.ffi.mjs";

const reusableRaycaster = new THREE.Raycaster();
const reusablePointer = new THREE.Vector2();

/** @returns {THREE.Scene} */
export function createScene() {
  return new THREE.Scene();
}

/**
 * @param {THREE.Scene} scene
 * @param {string} color
 * @returns {THREE.Scene}
 */
export function setSceneBackgroundColor(scene, color) {
  scene.background = new THREE.Color(color);
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {THREE.Texture} texture
 * @returns {THREE.Scene}
 */
export function setSceneBackgroundTexture(scene, texture) {
  scene.background = texture;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {THREE.CubeTexture} cubeTexture
 * @returns {THREE.Scene}
 */
export function setSceneBackgroundCubeTexture(scene, cubeTexture) {
  scene.background = cubeTexture;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @returns {THREE.Scene}
 */
export function clearSceneBackground(scene) {
  scene.background = null;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {number} blurriness
 * @returns {THREE.Scene}
 */
export function setSceneBackgroundBlurriness(scene, blurriness) {
  scene.backgroundBlurriness = blurriness;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {number} intensity
 * @returns {THREE.Scene}
 */
export function setSceneBackgroundIntensity(scene, intensity) {
  scene.backgroundIntensity = intensity;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {THREE.Texture} texture
 * @returns {THREE.Scene}
 */
export function setSceneEnvironmentTexture(scene, texture) {
  scene.environment = texture;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {THREE.CubeTexture} cubeTexture
 * @returns {THREE.Scene}
 */
export function setSceneEnvironmentCubeTexture(scene, cubeTexture) {
  scene.environment = cubeTexture;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @returns {THREE.Scene}
 */
export function clearSceneEnvironment(scene) {
  scene.environment = null;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {number} intensity
 * @returns {THREE.Scene}
 */
export function setSceneEnvironmentIntensity(scene, intensity) {
  scene.environmentIntensity = intensity;
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {string} color
 * @param {number} near
 * @param {number} far
 * @returns {THREE.Scene}
 */
export function setSceneFog(scene, color, near, far) {
  scene.fog = new THREE.Fog(color, near, far);
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @param {string} color
 * @param {number} density
 * @returns {THREE.Scene}
 */
export function setSceneFogExp2(scene, color, density) {
  scene.fog = new THREE.FogExp2(color, density);
  return scene;
}

/**
 * @param {THREE.Scene} scene
 * @returns {THREE.Scene}
 */
export function clearSceneFog(scene) {
  scene.fog = null;
  return scene;
}

/** @param {THREE.Object3D | null} object @returns {boolean} */
function isShown(object) {
  for (let current = object; current; current = current.parent) {
    if (!current.visible) return false;
  }
  return true;
}

/** @param {THREE.Scene} scene @param {THREE.Camera} camera @param {{ x: number, y: number }} at @returns {any} */
export function pick(scene, camera, at) {
  scene.updateMatrixWorld();
  camera.updateWorldMatrix(true, false);
  reusableRaycaster.setFromCamera(reusablePointer.set(at.x, at.y), camera);
  // Three.js also finds hidden objects.
  const hit = reusableRaycaster
    .intersectObjects(scene.children, true)
    .find(({ object }) => isShown(object));
  return result_from_nullable(
    hit &&
      Hit$Hit(
        hit.object,
        vec3_from_three(hit.point),
        option_from_nullable(hit.instanceId),
      ),
  );
}
