import {
  CanvasTexture, CircleGeometry, CylinderGeometry, Group, LatheGeometry,
  MathUtils, Mesh, MeshBasicMaterial, MeshPhongMaterial, PerspectiveCamera, PlaneGeometry,
  Scene, SphereGeometry, TorusGeometry, Vector2, WebGLRenderer, HemisphereLight, DirectionalLight,
  type BufferGeometry, type Material,
} from 'three';

// A small studio product view. The optical axis is +Z, with the tilt pivot nested
// in the rotating yoke so that a full pan never changes the mount's orientation.
export function createCameraModel(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  const scene = new Scene();
  const camera = new PerspectiveCamera(18, 1, 0.1, 30);
  camera.position.set(4.1, -3.65, 9.7);
  camera.lookAt(0, 0, 0);
  scene.add(new HemisphereLight(0xf7fcff, 0xc4d2df, 1.48));
  function softbox(x: number, y: number, z: number, color: number, intensity: number) {
    const light = new DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }
  softbox(-2, 2, 2, 0xfffefa, 1.75);
  softbox(2, 1, -2, 0xd7edff, 1.75);
  softbox(-1, -2, -1, 0xc9e3ff, 0.95);

  const materials = new Set<Material>();
  const geometries = new Set<BufferGeometry>();
  function part(parent: Group | Scene, geometry: BufferGeometry, material: Material) {
    geometries.add(geometry);
    materials.add(material);
    const mesh = new Mesh(geometry, material);
    parent.add(mesh);
    return mesh;
  }
  function surface(color: number, specular: number, shininess = 50) {
    return new MeshPhongMaterial({ color, specular, shininess });
  }
  const housing = surface(0xf3f5f6, 0x555d63, 40);
  const satin = surface(0xabb2ba, 0x9fadba);
  const dark = surface(0x19212a, 0x596572, 23);
  const rubber = surface(0x080d11, 0x171e28);
  const glass = surface(0x051b2a, 0xd5edff, 110);
  const silver = surface(0x586271, 0xe8f5ff, 80);

  // Profiles are [radius, height], in units of the outer housing radius.
  function shell(parent: Group, material: Material, profile: [number, number][], start = 0, sweep = 2 * Math.PI) {
    const path = profile.map(([r, y]) => new Vector2(r, y));
    return part(parent, new LatheGeometry(path, 56, start, sweep), material);
  }
  function band(parent: Group, material: Material, radius: number, bottom: number, top: number) {
    const mesh = part(parent, new CylinderGeometry(radius, radius, top - bottom, 56), material);
    mesh.position.y = (top + bottom) / 2;
    return mesh;
  }
  const mount = new Group();
  const yoke = new Group();
  const fixed = new Group();
  const turntable = new Group();
  const head = new Group();
  scene.add(mount, turntable, fixed);
  turntable.add(yoke, head);

  // Ceiling plate, conduit, weather seal and cast motor enclosure.
  shell(mount, housing, [[0,1.24],[.43,1.24],[.51,1.27],[.52,1.3],[.52,1.36],[0,1.36]]);
  band(mount, satin, .295, 1.08, 1.25);
  band(mount, rubber, .34, 1.09, 1.115);
  shell(mount, housing, [[0,.095],[.932,.095],[.96,.13],[.96,.39],[.925,.52],[.735,.88],[.67,.95],[.43,1.02],[.39,1.055],[.39,1.105],[0,1.105]]);
  band(mount, satin, .961, .278, .294);
  band(mount, rubber, .931, .023, .125);
  const hex = new CylinderGeometry(.028, .028, .022, 6);
  for (let i = 0; i < 6; ++i) {
    const angle = i * Math.PI / 3;
    const bolt = part(mount, hex, silver);
    bolt.position.set(Math.sin(angle) * .955, .21, Math.cos(angle) * .955);
    bolt.rotation.set(Math.PI / 2, angle, 0, 'YXZ');
  }
  const screw = new CylinderGeometry(.033, .033, .015, 10);
  for (let i = 0; i < 6; ++i) {
    const angle = i * Math.PI / 3;
    part(mount, screw, silver).position.set(Math.cos(angle)*.434, 1.245, Math.sin(angle)*.434);
  }

  // The pan bearing terminates in two curved arms around the tilt axis.
  shell(yoke, housing, [[0,.265],[.90,.265],[.955,.295],[.955,.437],[.943,.452],[0,.452]]);
  band(yoke, dark, .82, .22, .27);
  // Extend just the ends of a half revolution up into the bearing.
  const arc = Math.PI / 54;
  const arm = shell(yoke, housing, [
    [0,.605],[.675,.605],[.717,.615],[.718,.633],[.686,.664],[.608,.727],
    [.49,.807],[.397,.855],[.29,.902],[.16,.931],[0,.946],
  ], -arc, Math.PI + 2 * arc);
  arm.geometry.rotateZ(-Math.PI / 2);
  const vertices = arm.geometry.getAttribute('position');
  const angles = arm.geometry.getAttribute('uv');
  for (let i = 0; i < vertices.count; i++) {
    if (angles.getX(i) === 0 || angles.getX(i) === 1) vertices.setY(i, .34);
  }
  arm.geometry.computeVertexNormals();
  part(yoke, arm.geometry, housing).rotation.y = Math.PI;
  for (const side of [-1, 1]) {
    const pivot = new Group();
    yoke.add(pivot);
    pivot.rotation.z = -side * Math.PI / 2;
    band(pivot, silver, .195, .918, .94);
    shell(pivot, housing, [[.184,.935],[.18,.948],[.158,.969],[0,.969]]);
  }

  // In fixed mode a compact bracket holds a white turret and the same optics.
  shell(fixed, housing, [[0,.155],[.86,.155],[.92,.19],[.99,.38],[1,.416],[1,.64],[.98,.655],[0,.655]]);
  band(fixed, dark, .82, .096, .175);
  band(fixed, satin, 1.001, .547, .562);
  const cut = Math.acos(.55 / .8);
  const ball = part(head, new SphereGeometry(.8, 56, 28, 0, 2 * Math.PI, cut, Math.PI - cut), dark);
  ball.rotation.x = Math.PI / 2;
  const optics = new Group();
  head.add(optics);
  optics.rotation.x = Math.PI / 2;
  shell(optics, rubber, [[.58,.54],[.58,.573],[.56,.608],[.536,.614],[.532,.618],[0,.618]]);
  band(optics, dark, .523, .617, .624);
  band(optics, rubber, .342, .62, .664);
  band(optics, silver, .324, .662, .678);
  shell(optics, dark, [[.312,.67],[.312,.694],[.295,.708],[.26,.708],[.23,.68],[0,.68]]);
  const emitters = new CylinderGeometry(.068, .068, .015, 18);
  const diodes = new SphereGeometry(.047, 14, 10);
  for (let i = 0; i < 8; i++) {
    const a = (i + .5) * Math.PI / 4;
    const x = .434 * Math.sin(a), z = .434 * Math.cos(a);
    part(optics, emitters, rubber).position.set(x, .63, z);
    part(optics, diodes, silver).position.set(x, .625, z);
  }
  const lens = new Group();
  optics.add(lens);
  const objective = part(lens, new SphereGeometry(.23, 36, 18), glass);
  objective.scale.y = .31;
  const bezel = part(lens, new TorusGeometry(.185, .009, 8, 40), surface(0x3d9acc, 0x50d2ff));
  bezel.rotation.x = Math.PI / 2;
  bezel.position.y = .042;
  const iris = part(lens, new SphereGeometry(.127, 32, 16), surface(0x020912, 0x729ec5));
  iris.scale.y = .28;
  iris.position.y = .05;
  const glint = part(lens, new CircleGeometry(.037, 18), new MeshBasicMaterial({ color: 0xc4eeff }));
  glint.rotation.x = -Math.PI / 2;
  glint.position.set(-.06, .085, -.078);

  const shadowMap = document.createElement('canvas');
  shadowMap.width = shadowMap.height = 96;
  const ctx = shadowMap.getContext('2d')!;
  const gradient = ctx.createRadialGradient(48,48,0,48,48,48);
  gradient.addColorStop(0, 'rgba(7,37,61,.22)');
  gradient.addColorStop(1, 'rgba(7,37,61,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,96,96);
  const texture = new CanvasTexture(shadowMap);
  const shadow = part(scene, new PlaneGeometry(2.4, .29), new MeshBasicMaterial({map: texture, transparent: true, depthWrite: false}));
  shadow.quaternion.copy(camera.quaternion);

  let sized = false;
  function draw() { if (sized) renderer.render(scene, camera); }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.zoom = Math.min(1.08, camera.aspect * 1.55);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    sized = true;
    draw();
  }
  function update(pan: number, tilt: number, zoom: number, ptz: boolean) {
    mount.visible = yoke.visible = ptz;
    fixed.visible = !ptz;
    turntable.position.y = ptz ? -.39 : -.17;
    ball.material = ptz ? dark : housing;
    turntable.rotation.y = ptz ? MathUtils.degToRad(pan) : 0;
    head.rotation.x = MathUtils.degToRad(-tilt);
    lens.scale.setScalar(.88 + .024 * (zoom - 1));
    lens.position.y = .686 + .011 * (zoom - 1);
    shadow.position.y = ptz ? -1.47 : -1.22;
    draw();
  }
  const observer = new ResizeObserver(resize);
  update(0, -22, 1, true);
  observer.observe(canvas);
  return {
    update,
    dispose() {
      observer.disconnect();
      texture.dispose();
      materials.forEach(material => material.dispose());
      geometries.forEach(geometry => geometry.dispose());
      renderer.dispose();
    },
  };
}
