import { SceneManager } from './core/SceneManager.js';
import { PhysicsWorld } from './physics/PhysicsWorld.js';
import { Floor } from './world/Floor.js';
import { Lights } from './world/Lights.js';
import { ObjectSpawner } from './world/ObjectSpawner.js';
import { Player } from './player/Player.js';
import { TeleportController } from './player/TeleportController.js';
import { Interface } from './ui/Interface.js';
import * as THREE from 'three';

async function main() {
  const sceneManager = new SceneManager();
  const physicsWorld = new PhysicsWorld();
  
  await physicsWorld.init();

  const lights = new Lights(sceneManager.scene);
  const floor = new Floor(sceneManager.scene, physicsWorld);
  const player = new Player(sceneManager.scene, physicsWorld);
  const objectSpawner = new ObjectSpawner(sceneManager.scene, physicsWorld);
  
  const teleportController = new TeleportController(sceneManager.camera, sceneManager.scene, player);
  const ui = new Interface(objectSpawner, physicsWorld);
  
  function animate() {
    requestAnimationFrame(animate);

    // Update physics
    physicsWorld.update();

    // Sync visual meshes with physics bodies
    player.update();
    objectSpawner.update();

    sceneManager.render();
  }

  animate();
}

main();
