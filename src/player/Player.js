import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';

export class Player {
  constructor(scene, physicsWorld) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.mesh = null;
    this.body = null;
    
    this.create();
  }

  create() {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.castShadow = true;
    this.mesh.position.set(0, 5, 0);
    this.scene.add(this.mesh);

    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(0, 5, 0);
    this.body = this.physicsWorld.createRigidBody(bodyDesc);

    const colliderDesc = RAPIER.ColliderDesc.cuboid(0.5, 0.5, 0.5);
    this.physicsWorld.createCollider(colliderDesc, this.body);
  }

  update() {
    if (this.body && this.mesh) {
      const translation = this.body.translation();
      const rotation = this.body.rotation();
      
      this.mesh.position.set(translation.x, translation.y, translation.z);
      this.mesh.quaternion.set(rotation.x, rotation.y, rotation.z, rotation.w);
    }
  }

  teleport(x, y, z) {
    if (this.body) {
      this.body.setTranslation({ x, y, z }, true);
      this.body.setLinvel({ x: 0, y: 0, z: 0 }, true);
      this.body.setAngvel({ x: 0, y: 0, z: 0 }, true);
    }
  }
}
