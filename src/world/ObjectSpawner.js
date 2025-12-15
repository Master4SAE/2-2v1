import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';

export class ObjectSpawner {
  constructor(scene, physicsWorld) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.objects = [];
  }

  spawnCube() {
    const size = 0.5 + Math.random() * 0.5;
    const geometry = new THREE.BoxGeometry(size, size, size);
    const material = new THREE.MeshStandardMaterial({ 
      color: Math.random() * 0xffffff,
      roughness: 0.7,
      metalness: 0.1
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // Random position above the floor
    const x = (Math.random() - 0.5) * 10;
    const z = (Math.random() - 0.5) * 10;
    const y = 5 + Math.random() * 5;

    mesh.position.set(x, y, z);
    this.scene.add(mesh);

    // Physics
    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(x, y, z);
    const body = this.physicsWorld.createRigidBody(bodyDesc);

    const colliderDesc = RAPIER.ColliderDesc.cuboid(size / 2, size / 2, size / 2);
    this.physicsWorld.createCollider(colliderDesc, body);

    this.objects.push({ mesh, body });
  }

  spawnSphere() {
    const radius = 0.3 + Math.random() * 0.4;
    const geometry = new THREE.SphereGeometry(radius, 32, 32);
    const material = new THREE.MeshStandardMaterial({ 
      color: Math.random() * 0xffffff,
      roughness: 0.5,
      metalness: 0.3
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const x = (Math.random() - 0.5) * 10;
    const z = (Math.random() - 0.5) * 10;
    const y = 5 + Math.random() * 5;

    mesh.position.set(x, y, z);
    this.scene.add(mesh);

    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(x, y, z);
    const body = this.physicsWorld.createRigidBody(bodyDesc);

    const colliderDesc = RAPIER.ColliderDesc.ball(radius);
    this.physicsWorld.createCollider(colliderDesc, body);

    this.objects.push({ mesh, body });
  }

  update() {
    for (const obj of this.objects) {
      const translation = obj.body.translation();
      const rotation = obj.body.rotation();
      
      obj.mesh.position.set(translation.x, translation.y, translation.z);
      obj.mesh.quaternion.set(rotation.x, rotation.y, rotation.z, rotation.w);

      // Simple cleanup if objects fall too low
      if (translation.y < -20) {
        this.removeObject(obj);
      }
    }
    // Filter out removed objects
    this.objects = this.objects.filter(obj => obj.mesh.parent !== null);
  }

  removeObject(obj) {
    this.scene.remove(obj.mesh);
    obj.mesh.geometry.dispose();
    obj.mesh.material.dispose();
    this.physicsWorld.world.removeRigidBody(obj.body);
    // Note: Colliders are automatically removed when the rigid body is removed
    
    // Mark for removal from array
    obj.mesh.parent = null; 
  }

  clear() {
    while(this.objects.length > 0) {
      this.removeObject(this.objects[0]);
      this.objects.shift();
    }
  }
}
