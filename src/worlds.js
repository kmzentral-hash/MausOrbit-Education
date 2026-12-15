import * as T from 'three';

export const worlds = {
  galaxy: { sky: 0x080c2a, ground: 0x161b42, colors: [0x8275ef, 0x4cd9fa, 0xf6a456] },
  ocean: { sky: 0x084b69, ground: 0x157585, colors: [0xfe7d86, 0x54d9c4, 0xc892ff] },
  desert: { sky: 0xbd745b, ground: 0xa65534, colors: [0xc96d44, 0xe59a57, 0x863e37] },
  rainbow: { sky: 0x4e3b87, ground: 0x563984, colors: [0xe29cff, 0x55e8ea, 0xe957a8] },
  candy: { sky: 0xa74177, ground: 0x7d3457, colors: [0xf875a2, 0xf7bf6a, 0x63dcc9] },
};

function registerMotion(group, mesh, motion) {
  const motions = group.userData.mausorbitMotion ?? (group.userData.mausorbitMotion = []);
  motions.push({
    mesh,
    baseY: mesh.position.y,
    baseRotationY: mesh.rotation.y,
    baseRotationZ: mesh.rotation.z,
    ...motion,
  });
}

/** Animate scenic details without changing their resting pose for reduced motion. */
export function animateLandscape(group, time = 0, reducedMotion = false) {
  if (!group) return;
  if (reducedMotion) {
    for (const item of group.userData.mausorbitMotion ?? []) {
      item.mesh.position.y = item.baseY;
      item.mesh.rotation.y = item.baseRotationY;
      item.mesh.rotation.z = item.baseRotationZ;
    }
    return;
  }
  for (const item of group.userData.mausorbitMotion ?? []) {
    const phase = time * item.speed + item.phase;
    item.mesh.position.y = item.baseY + Math.sin(phase) * item.bob;
    item.mesh.rotation.y = item.baseRotationY + time * item.spin;
    item.mesh.rotation.z = item.baseRotationZ + Math.sin(phase) * item.sway;
  }
}

export function makeLandscape(id) {
  const palette = worlds[id];
  const group = new T.Group();
  const materials = palette.colors.map(
    (color) => new T.MeshStandardMaterial({ color, roughness: 0.63 }),
  );
  const ball = new T.IcosahedronGeometry(1, 1);
  const smooth = new T.SphereGeometry(1, 24, 16);
  const spire = new T.ConeGeometry(1, 2, 6);
  const ring = new T.TorusGeometry(1, 0.055, 9, 56);
  const stone = new T.BoxGeometry(1, 1, 1);
  function shape(geometry, material, x, y, z, width, height, depth) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    group.add(mesh);
    return mesh;
  }
  for (let index = 0; index < 36; index++) {
    const side = index % 2 ? -1 : 1;
    const x = side * (4 + ((index * 17) % 29) / 3);
    const z = -index * 1.8;
    const size = 0.55 + ((index * 11) % 19) / 11;
    const material = materials[index % materials.length];
    switch (id) {
      case 'galaxy':
        registerMotion(
          group,
          shape(ball, material, x, Math.sin(index * 3) * 4, z, size, size * 0.7, size),
          { bob: 0.055, sway: 0, spin: 0.018, speed: 0.5, phase: index * 0.37 },
        );
        break;
      case 'ocean':
        for (let branch = -1; branch <= 1; branch++) {
          const coral = shape(
            spire,
            material,
            x + branch * size * 0.55,
            -2.7 + size,
            z,
            size * 0.42,
            size,
            size * 0.42,
          );
          coral.rotation.z = branch * -0.36;
          registerMotion(group, coral, {
            bob: 0.025,
            sway: 0.055,
            spin: 0,
            speed: 0.62,
            phase: index * 0.21 + branch * 0.55,
          });
        }
        break;
      case 'desert': {
        const duneRock = shape(stone, material, x, -0.7, z, size * 2.4, size * 3.8, size * 2.7);
        duneRock.rotation.y = index * 0.31;
        registerMotion(group, duneRock, {
          bob: 0.012,
          sway: 0.006,
          spin: 0,
          speed: 0.38,
          phase: index * 0.28,
        });
        break;
      }
      case 'rainbow':
        registerMotion(
          group,
          shape(ball, material, x, -0.5 + Math.sin(index), z, size * 2, size * 0.65, size * 1.5),
          { bob: 0.075, sway: 0.012, spin: 0.008, speed: 0.45, phase: index * 0.3 },
        );
        shape(
          spire,
          materials[(index + 1) % 3],
          x,
          0.7 + Math.sin(index),
          z,
          size * 0.55,
          size,
          size * 0.55,
        );
        break;
      case 'candy': {
        const candyStick = shape(spire, materials[1], x, -1.7, z, 0.27, size, 0.27);
        candyStick.rotation.z = Math.PI;
        registerMotion(group, candyStick, {
          bob: 0.045,
          sway: 0.015,
          spin: 0.008,
          speed: 0.5,
          phase: index * 0.24,
        });
        registerMotion(group, shape(smooth, material, x, -1.7 + size, z, size, size, size * 0.55), {
          bob: 0.055,
          sway: 0.018,
          spin: 0,
          speed: 0.5,
          phase: index * 0.24,
        });
        break;
      }
    }
  }
  if (id === 'galaxy') {
    shape(smooth, materials[2], 7, 5, -26, 4, 4, 4);
    shape(ring, materials[0], 7, 5, -26, 6.1, 6.1, 6.1).rotation.x = 1.08;
    shape(smooth, materials[0], -11, 6, -34, 1.7, 1.7, 1.7);
  }
  if (id !== 'galaxy' && id !== 'rainbow') {
    shape(
      stone,
      new T.MeshStandardMaterial({ color: palette.ground }),
      0,
      -3.2,
      -38,
      110,
      0.5,
      135,
    );
  }
  shape(
    stone,
    new T.MeshStandardMaterial({ color: palette.ground, metalness: 0.35 }),
    0,
    -1.5,
    -39,
    3.8,
    0.18,
    110,
  );
  const markers = new T.MeshBasicMaterial({ color: palette.colors[1] });
  for (let index = 0; index < 24; index++) {
    for (const x of [-1.85, 1.85]) shape(stone, markers, x, -1.396, -index * 3.4, 0.06, 0.02, 1.45);
  }
  return group;
}

export function disposeLandscape(group) {
  const geometries = new Set();
  const materials = new Set();
  group.traverse((object) => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    for (const material of [object.material].flat()) materials.add(material);
  });
  for (const material of materials) material.dispose();
  for (const geometry of geometries) geometry.dispose();
}
