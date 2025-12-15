import RAPIER from '@dimforge/rapier3d-compat';

export class PhysicsWorld {
  constructor() {
    this.world = null;
    this.gravity = { x: 0.0, y: -9.81, z: 0.0 };
    this.eventQueue = null;
  }

  async init() {
    await RAPIER.init();
    this.world = new RAPIER.World(this.gravity);
    this.eventQueue = new RAPIER.EventQueue();
  }

  update(deltaTime) {
    if (this.world) {
      this.world.step(this.eventQueue);
    }
  }

  createRigidBody(desc) {
    return this.world.createRigidBody(desc);
  }

  createCollider(desc, parentBody) {
    return this.world.createCollider(desc, parentBody);
  }
}
