import * as THREE from 'three';
import type { WeaponAttachmentConfig } from './WeaponConfig';

export interface WeaponMount {
  root: THREE.Group;
  bladeHilt: THREE.Vector3;
  bladeTip: THREE.Vector3;
}

export function filterWeaponVariant(scene: THREE.Object3D, meshNamePrefix?: string): number {
  const meshes: THREE.Mesh[] = [];
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh) meshes.push(object);
  });
  if (!meshNamePrefix) return meshes.length;

  const selected = meshes.filter((mesh) => mesh.name.startsWith(`${meshNamePrefix}_`));
  const selectedSet = new Set(selected);
  for (const mesh of meshes) {
    if (!selectedSet.has(mesh)) mesh.removeFromParent();
  }
  return selected.length;
}

export function createWeaponMount(
  scene: THREE.Object3D,
  attachment: WeaponAttachmentConfig,
  scaleMultiplier = 1,
): WeaponMount {
  const bounds = new THREE.Box3().setFromObject(scene);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const axis = attachment.lengthAxis;
  const length = size[axis];
  if (!Number.isFinite(length) || length <= 0) {
    throw new Error(`Weapon has invalid ${axis.toUpperCase()}-axis bounds.`);
  }

  const gripAtMaximum = attachment.gripEnd.startsWith('max-');
  const gripCoordinate = gripAtMaximum ? bounds.max[axis] : bounds.min[axis];
  const tipCoordinate = gripAtMaximum ? bounds.min[axis] : bounds.max[axis];
  const bladeHilt = center.clone();
  const bladeTip = center.clone();
  bladeHilt[axis] = gripCoordinate;
  bladeTip[axis] = tipCoordinate;

  scene.position.copy(center).negate();
  scene.position[axis] = -gripCoordinate;

  const sourceDirection = new THREE.Vector3();
  sourceDirection[axis] = gripAtMaximum ? -1 : 1;
  const root = new THREE.Group();
  root.quaternion.setFromUnitVectors(sourceDirection, new THREE.Vector3(0, 1, 0));
  root.scale.setScalar((attachment.targetHeight * scaleMultiplier) / length);
  root.position.y = attachment.gripOffset;
  root.add(scene);
  return { root, bladeHilt, bladeTip };
}
