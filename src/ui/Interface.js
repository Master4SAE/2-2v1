export class Interface {
  constructor(objectSpawner, physicsWorld) {
    this.objectSpawner = objectSpawner;
    this.physicsWorld = physicsWorld;
    this.container = null;
    
    this.createUI();
  }

  createUI() {
    this.container = document.createElement('div');
    this.container.style.position = 'absolute';
    this.container.style.top = '20px';
    this.container.style.right = '20px';
    this.container.style.padding = '20px';
    this.container.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    this.container.style.borderRadius = '8px';
    this.container.style.color = '#fff';
    this.container.style.fontFamily = 'Segoe UI, Helvetica, Arial, sans-serif';
    this.container.style.display = 'flex';
    this.container.style.flexDirection = 'column';
    this.container.style.gap = '10px';
    this.container.style.minWidth = '200px';

    const title = document.createElement('h3');
    title.textContent = 'Control Panel';
    title.style.margin = '0 0 10px 0';
    title.style.textAlign = 'center';
    this.container.appendChild(title);

    const helpText = document.createElement('p');
    helpText.style.fontSize = '12px';
    helpText.style.color = '#ccc';
    helpText.style.margin = '0 0 10px 0';
    helpText.innerHTML = 'Left Click: Teleport<br>Buttons: Spawn Objects';
    this.container.appendChild(helpText);

    this.createButton('Spawn Cube', () => this.objectSpawner.spawnCube());
    this.createButton('Spawn Sphere', () => this.objectSpawner.spawnSphere());
    this.createButton('Clear Objects', () => this.objectSpawner.clear());

    document.body.appendChild(this.container);
  }

  createButton(text, onClick) {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.style.padding = '8px 12px';
    btn.style.border = 'none';
    btn.style.borderRadius = '4px';
    btn.style.backgroundColor = '#4CAF50';
    btn.style.color = 'white';
    btn.style.cursor = 'pointer';
    btn.style.fontSize = '14px';
    btn.style.transition = 'background-color 0.2s';

    btn.addEventListener('mouseenter', () => {
      btn.style.backgroundColor = '#45a049';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.backgroundColor = '#4CAF50';
    });
    btn.addEventListener('mousedown', () => {
        btn.style.transform = 'scale(0.98)';
    });
    btn.addEventListener('mouseup', () => {
        btn.style.transform = 'scale(1)';
    });

    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent click from triggering teleport
        onClick();
    });

    this.container.appendChild(btn);
  }
}
