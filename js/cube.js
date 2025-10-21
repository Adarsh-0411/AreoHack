let scene, camera, renderer, controls;
let cubies = [];
let pivot = new THREE.Group();

function setupThreeJS() {
    const container = document.getElementById('cubeCanvas');

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(4, 4, 5);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    scene.add(pivot);
}

function createCube() {
    cubies.forEach(cube => scene.remove(cube));
    cubies = [];

    const colors = ['#ffffff', '#ff0000', '#0000ff', '#ffa500', '#008000', '#ffff00'];
    const faceMaterials = colors.map(color => new THREE.MeshLambertMaterial({ color }));
    const black = new THREE.MeshLambertMaterial({ color: 0x000000 });

    const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });
    const SIZE = 3, GAP = 0.05, OFFSET = (SIZE - 1) / 2 * (1 + GAP);

    for (let x = 0; x < SIZE; x++) {
        for (let y = 0; y < SIZE; y++) {
            for (let z = 0; z < SIZE; z++) {
                if (x === 1 && y === 1 && z === 1) continue;

                const materials = [
                    x === 2 ? faceMaterials[1] : black,
                    x === 0 ? faceMaterials[3] : black,
                    y === 2 ? faceMaterials[0] : black,
                    y === 0 ? faceMaterials[5] : black,
                    z === 2 ? faceMaterials[2] : black,
                    z === 0 ? faceMaterials[4] : black
                ];

                const box = new THREE.BoxGeometry(1, 1, 1);
                const cube = new THREE.Mesh(box, materials);
                cube.position.set(x * 1.05 - OFFSET, y * 1.05 - OFFSET, z * 1.05 - OFFSET);

                const edges = new THREE.EdgesGeometry(box);
                const outline = new THREE.LineSegments(edges, edgeMaterial);
                cube.add(outline);

                cubies.push(cube);
                scene.add(cube);
            }
        }
    }
}
