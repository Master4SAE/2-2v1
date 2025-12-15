import * as THREE from 'three';

export class TeleportController {
  constructor(camera, scene, player) {
    this.camera = camera;
    this.scene = scene;
    this.player = player;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    window.addEventListener('click', this.onClick.bind(this));
  }

  onClick(event) {
    // Calculate mouse position in normalized device coordinates
    // (-1 to +1) for both components
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);

    // Intersect against all objects in the scene
    // In a real app, you might want to limit this to just "teleportable" surfaces
    const intersects = this.raycaster.intersectObjects(this.scene.children);

    for (let i = 0; i < intersects.length; i++) {
        // Don't teleport on top of the player itself
        if (intersects[i].object !== this.player.mesh) {
            const point = intersects[i].point;
            // Teleport the player slightly above the impact point to avoid getting stuck
            this.player.teleport(point.x, point.y + 1, point.z);
            console.log(`Teleported to ${point.x.toFixed(2)}, ${point.y.toFixed(2)}, ${point.z.toFixed(2)}`);
            break; 
        }
    }
  }
}
