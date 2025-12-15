import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';

export class Floor {
  constructor(scene, physicsWorld) {
    this.scene = scene;
    this.physicsWorld = physicsWorld;
    this.mesh = null;
    this.body = null;
    
    this.create();
  }

  create() {
    // Custom floor: A large circular platform with some irregularity or distinct color
    // instead of a default box.
    const geometry = new THREE.CylinderGeometry(20, 20, 1, 32);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0x3a7e5c, 
      roughness: 0.8 
    });
    
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.receiveShadow = true;
    this.mesh.position.y = -0.5; // Top surface at y=0
    
    this.scene.add(this.mesh);

    // Physics Body
    const bodyDesc = RAPIER.RigidBodyDesc.fixed()
      .setTranslation(0, -0.5, 0);
    this.body = this.physicsWorld.createRigidBody(bodyDesc);

    // Physics Collider
    // Cylinder collider in Rapier is defined by half-height and radius
    const colliderDesc = RAPIER.ColliderDesc.cylinder(0.5, 20);
    this.physicsWorld.createCollider(colliderDesc, this.body);

    this.addObstacles();
  }

  addObstacles() {
    // Add some static obstacles to make the level interesting
    const obstacleCount = 5;
    const geometry = new THREE.BoxGeometry(2, 4, 2);
    const material = new THREE.MeshStandardMaterial({ color: 0x555555 });

    for (let i = 0; i < obstacleCount; i++) {
        const angle = (i / obstacleCount) * Math.PI * 2;
        const radius = 12;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, 1.5, z); // Center y at 1.5 (height 4, base at -0.5)
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.scene.add(mesh);

        const bodyDesc = RAPIER.RigidBodyDesc.fixed().setTranslation(x, 1.5, z);
        const body = this.physicsWorld.createRigidBody(bodyDesc);
        const colliderDesc = RAPIER.ColliderDesc.cuboid(1, 2, 1);
        this.physicsWorld.createCollider(colliderDesc, body);
    }
  }
}
