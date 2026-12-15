import { Mesh, MeshStandardMaterial, OctahedronGeometry } from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

export function makeModel() {
  // The Three.js exporter uses FileReader in its binary export path.
  globalThis.FileReader ??= class {
    async readAsArrayBuffer(blob) {
      this.result = await blob.arrayBuffer();
      this.onloadend();
    }
  };
  const geometry = new OctahedronGeometry(1.05);
  const material = new MeshStandardMaterial({ color: 0x58ddfa, metalness: 0.6, roughness: 0.25 });
  const mesh = new Mesh(geometry, material);
  mesh.name = 'MausOrbit Lernkristall';
  return new GLTFExporter().parseAsync(mesh, { binary: true }).finally(() => {
    geometry.dispose();
    material.dispose();
  });
}
