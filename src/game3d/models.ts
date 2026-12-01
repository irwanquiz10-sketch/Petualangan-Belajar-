import * as THREE from 'three';
import { CharacterId } from '../types/nusaquest';
import { CHARACTER_META } from '../components/ExpeditionArtwork';
import {
  createDinoScaleTexture,
  createNumberBadgeTexture,
  createPrasastiFaceTexture,
} from './textures';

export type MonsterVariant = 'trex' | 'raptor' | 'triceratops' | 'golem';

export interface ExplorerRig {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  headGroup: THREE.Group;
}

export interface MonsterRig {
  group: THREE.Group;
  variant: MonsterVariant;
  bodyGroup: THREE.Group;
  jawPivot: THREE.Group | null;
  tailPivot: THREE.Group | null;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
}

export interface PrasastiRig {
  group: THREE.Group;
  cubeMesh: THREE.Mesh;
  haloMesh: THREE.Mesh;
  badgeSprite: THREE.Sprite;
  answeredMaterial: THREE.MeshStandardMaterial;
}

export interface FinishRig {
  group: THREE.Group;
  bannerSegments: THREE.Mesh[];
  beaconMesh: THREE.Mesh;
  bannerMaterial: THREE.MeshStandardMaterial;
  beaconMaterial: THREE.MeshStandardMaterial;
}

export function createExplorerModel(character: CharacterId): ExplorerRig {
  const meta = CHARACTER_META[character];
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const tunicMat = new THREE.MeshStandardMaterial({
    color: meta.primary,
    roughness: 0.82,
    metalness: 0.05,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: meta.secondary,
    roughness: 0.25,
    metalness: 0.82,
  });
  const hatMat = new THREE.MeshStandardMaterial({
    color: meta.hatColor,
    roughness: 0.72,
    metalness: 0.08,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xfcd5b5,
    roughness: 0.68,
    metalness: 0.02,
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    roughness: 0.88,
    metalness: 0.05,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x1b4332,
    roughness: 0.84,
    metalness: 0.04,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.12,
    metalness: 0.1,
  });

  // Legs (pivot at hip y = 0.56, feet sit flush at y = 0)
  const makeLeg = (zOffset: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.56, zOffset);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.42, 12), pantsMat);
    thigh.position.y = -0.21;
    thigh.castShadow = true;
    pivot.add(thigh);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.18), leatherMat);
    boot.position.set(0.05, -0.49, 0);
    boot.castShadow = true;
    pivot.add(boot);

    return pivot;
  };

  const leftLeg = makeLeg(-0.16);
  const rightLeg = makeLeg(0.16);
  bodyGroup.add(leftLeg, rightLeg);

  // Torso (centered at y = 0.86)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.62, 14), tunicMat);
  torso.position.set(0, 0.86, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyGroup.add(torso);

  // Metallic belt + buckle
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.285, 0.1, 14), leatherMat);
  belt.position.set(0, 0.66, 0);
  bodyGroup.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.16), accentMat);
  buckle.position.set(0.26, 0.66, 0);
  bodyGroup.add(buckle);

  // Expedition Backpack on back (-X)
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.48, 0.38), leatherMat);
  pack.position.set(-0.32, 0.88, 0);
  pack.castShadow = true;
  bodyGroup.add(pack);

  const bedroll = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.42, 12), accentMat);
  bedroll.rotation.x = Math.PI / 2;
  bedroll.position.set(-0.33, 1.15, 0);
  bodyGroup.add(bedroll);

  // Arms (pivot at shoulder y = 1.08)
  const makeArm = (zOffset: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(0, 1.08, zOffset);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.075, 0.34, 10), tunicMat);
    sleeve.position.y = -0.17;
    sleeve.castShadow = true;
    pivot.add(sleeve);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), skinMat);
    hand.position.y = -0.37;
    pivot.add(hand);

    return pivot;
  };

  const leftArm = makeArm(-0.31);
  const rightArm = makeArm(0.31);
  bodyGroup.add(leftArm, rightArm);

  // Head group (neck at y = 1.24)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.38, 0);
  bodyGroup.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  // Eyes facing +X
  for (const zEye of [-0.09, 0.09]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), eyeMat);
    eye.position.set(0.21, 0.03, zEye);
    headGroup.add(eye);
  }

  // Character-specific 3D Headgear
  if (character === 'penjelajah') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.04, 18), hatMat);
    brim.position.y = 0.16;
    brim.castShadow = true;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.2, 16), accentMat);
    crown.position.y = 0.26;
    crown.castShadow = true;
    headGroup.add(brim, crown);
  } else if (character === 'ksatria') {
    const helm = new THREE.Mesh(
      new THREE.SphereGeometry(0.265, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hatMat
    );
    helm.position.y = 0.04;
    helm.castShadow = true;
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 8), accentMat);
    crest.position.set(0, 0.36, 0);
    headGroup.add(helm, crest);
  } else if (character === 'navigator') {
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.24, 3), hatMat);
    cap.position.y = 0.24;
    cap.rotation.y = Math.PI / 6;
    cap.castShadow = true;
    const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), accentMat);
    emblem.position.set(0.18, 0.21, 0);
    headGroup.add(cap, emblem);
  } else {
    const headband = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.255, 0.09, 16), hatMat);
    headband.position.y = 0.14;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.16, 6), accentMat);
    crown.position.y = 0.24;
    crown.castShadow = true;
    headGroup.add(headband, crown);
  }

  return {
    group,
    bodyGroup,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    headGroup,
  };
}

export function createMonsterModel(variant: MonsterVariant, maxAnisotropy: number): MonsterRig {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const eyeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.1,
    roughness: 0.15,
    metalness: 0.1,
  });
  const pupilMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.1,
    metalness: 0.2,
  });
  const ivoryMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    roughness: 0.28,
    metalness: 0.05,
  });

  if (variant === 'trex') {
    const scaleTex = createDinoScaleTexture('#991B1B', '#450A0A', maxAnisotropy);
    const hideMat = new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.72,
      metalness: 0.06,
    });
    const bellyMat = new THREE.MeshStandardMaterial({
      color: 0xfca5a5,
      roughness: 0.85,
      metalness: 0.02,
    });
    const spikeMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.35,
      metalness: 0.2,
    });

    // Hind legs
    const makeDinoLeg = (zOffset: number) => {
      const pivot = new THREE.Group();
      pivot.position.set(-0.08, 0.68, zOffset);

      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.24), hideMat);
      thigh.position.set(0, -0.14, 0);
      thigh.rotation.z = 0.22;
      thigh.castShadow = true;

      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.38, 0.18), hideMat);
      shin.position.set(-0.04, -0.44, 0);
      shin.castShadow = true;

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.22), hideMat);
      foot.position.set(0.08, -0.62, 0);
      foot.castShadow = true;

      for (const cz of [-0.07, 0, 0.07]) {
        const claw = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.12, 6), ivoryMat);
        claw.rotation.z = -Math.PI / 2;
        claw.position.set(0.28, -0.62, cz);
        pivot.add(claw);
      }

      pivot.add(thigh, shin, foot);
      return pivot;
    };

    const leftLeg = makeDinoLeg(-0.24);
    const rightLeg = makeDinoLeg(0.24);
    bodyGroup.add(leftLeg, rightLeg);

    // Muscular T-Rex torso angled forward
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.68, 0.54), hideMat);
    torso.position.set(0, 0.94, 0);
    torso.rotation.z = -0.22;
    torso.castShadow = true;
    torso.receiveShadow = true;
    bodyGroup.add(torso);

    const belly = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.5, 0.46), bellyMat);
    belly.position.set(0.08, 0.82, 0);
    belly.rotation.z = -0.22;
    bodyGroup.add(belly);

    // Dorsal ridge plates
    for (let s = 0; s < 4; s++) {
      const plate = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 5), spikeMat);
      plate.position.set(-0.28 + s * 0.2, 1.32 - s * 0.04, 0);
      plate.rotation.z = -0.3;
      bodyGroup.add(plate);
    }

    // Tiny T-Rex forearms
    for (const zArm of [-0.28, 0.28]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.09), hideMat);
      arm.position.set(0.36, 0.88, zArm);
      arm.rotation.z = -0.55;
      bodyGroup.add(arm);
    }

    // Articulated Heavy Tail (-X)
    const tailPivot = new THREE.Group();
    tailPivot.position.set(-0.38, 0.96, 0);
    const tailBase = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.95, 8), hideMat);
    tailBase.rotation.z = Math.PI / 2 + 0.14;
    tailBase.position.set(-0.46, 0.06, 0);
    tailBase.castShadow = true;
    tailPivot.add(tailBase);
    bodyGroup.add(tailPivot);

    // Massive Head & Upper Skull (+X)
    const headGroup = new THREE.Group();
    headGroup.position.set(0.46, 1.36, 0);
    bodyGroup.add(headGroup);

    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.34, 0.42), hideMat);
    skull.position.set(0.18, 0.08, 0);
    skull.castShadow = true;
    headGroup.add(skull);

    // Fierce brow ridges + glowing eyes
    for (const zSide of [-0.2, 0.2]) {
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.08), spikeMat);
      brow.position.set(0.14, 0.25, zSide);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), eyeGlowMat);
      eye.position.set(0.16, 0.16, zSide * 1.04);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), pupilMat);
      pupil.position.set(0.2, 0.16, zSide * 1.08);
      headGroup.add(brow, eye, pupil);
    }

    // Upper teeth
    for (let t = 0; t < 4; t++) {
      for (const tz of [-0.15, 0.15]) {
        const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 5), ivoryMat);
        tooth.rotation.z = Math.PI;
        tooth.position.set(0.16 + t * 0.1, -0.1, tz);
        headGroup.add(tooth);
      }
    }

    // Hinged Lower Jaw for chomping animation
    const jawPivot = new THREE.Group();
    jawPivot.position.set(0.02, -0.06, 0);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.34), hideMat);
    jaw.position.set(0.24, -0.05, 0);
    jawPivot.add(jaw);
    for (let t = 0; t < 3; t++) {
      for (const tz of [-0.12, 0.12]) {
        const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.085, 5), ivoryMat);
        tooth.position.set(0.2 + t * 0.11, 0.04, tz);
        jawPivot.add(tooth);
      }
    }
    headGroup.add(jawPivot);

    return { group, variant, bodyGroup, jawPivot, tailPivot, leftLeg, rightLeg };
  }

  if (variant === 'raptor') {
    const scaleTex = createDinoScaleTexture('#0F766E', '#134E4A', maxAnisotropy);
    const raptorMat = new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.65,
      metalness: 0.08,
    });
    const featherMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.45,
      metalness: 0.15,
    });

    const makeLeg = (zOffset: number) => {
      const pivot = new THREE.Group();
      pivot.position.set(-0.04, 0.56, zOffset);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.5, 10), raptorMat);
      leg.position.y = -0.25;
      leg.castShadow = true;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.14), raptorMat);
      foot.position.set(0.08, -0.52, 0);
      pivot.add(leg, foot);
      return pivot;
    };

    const leftLeg = makeLeg(-0.18);
    const rightLeg = makeLeg(0.18);
    bodyGroup.add(leftLeg, rightLeg);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.72, 12), raptorMat);
    torso.rotation.z = Math.PI / 2 - 0.35;
    torso.position.set(0.04, 0.72, 0);
    torso.castShadow = true;
    bodyGroup.add(torso);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(-0.28, 0.78, 0);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.05, 8), raptorMat);
    tail.rotation.z = Math.PI / 2 + 0.05;
    tail.position.set(-0.5, 0.04, 0);
    tailPivot.add(tail);
    bodyGroup.add(tailPivot);

    // Sleek raptor snout + feathered crest
    const headGroup = new THREE.Group();
    headGroup.position.set(0.4, 1.02, 0);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.22, 0.26), raptorMat);
    snout.position.set(0.16, 0.05, 0);
    snout.castShadow = true;
    headGroup.add(snout);

    for (let f = 0; f < 3; f++) {
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.2, 5), featherMat);
      crest.rotation.z = 0.65;
      crest.position.set(-0.02 - f * 0.08, 0.22 - f * 0.03, 0);
      headGroup.add(crest);
    }

    for (const ze of [-0.13, 0.13]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeGlowMat);
      eye.position.set(0.12, 0.1, ze);
      headGroup.add(eye);
    }

    const jawPivot = new THREE.Group();
    jawPivot.position.set(0.02, -0.05, 0);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.09, 0.2), raptorMat);
    jaw.position.set(0.2, -0.03, 0);
    jawPivot.add(jaw);
    headGroup.add(jawPivot);
    bodyGroup.add(headGroup);

    return { group, variant, bodyGroup, jawPivot, tailPivot, leftLeg, rightLeg };
  }

  if (variant === 'triceratops') {
    const scaleTex = createDinoScaleTexture('#B45309', '#78350F', maxAnisotropy);
    const armorMat = new THREE.MeshStandardMaterial({
      map: scaleTex,
      roughness: 0.78,
      metalness: 0.05,
    });
    const frillMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.45,
      metalness: 0.15,
    });

    const makeLeg = (xOff: number, zOff: number) => {
      const pivot = new THREE.Group();
      pivot.position.set(xOff, 0.48, zOff);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.48, 10), armorMat);
      col.position.y = -0.24;
      col.castShadow = true;
      pivot.add(col);
      return pivot;
    };

    const leftLeg = makeLeg(0.2, -0.24);
    const rightLeg = makeLeg(0.2, 0.24);
    const backLeft = makeLeg(-0.28, -0.24);
    const backRight = makeLeg(-0.28, 0.24);
    bodyGroup.add(leftLeg, rightLeg, backLeft, backRight);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.56, 0.58), armorMat);
    torso.position.set(-0.04, 0.68, 0);
    torso.castShadow = true;
    bodyGroup.add(torso);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(-0.48, 0.66, 0);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.56, 8), armorMat);
    tail.rotation.z = Math.PI / 2 + 0.25;
    tail.position.set(-0.24, -0.06, 0);
    tailPivot.add(tail);
    bodyGroup.add(tailPivot);

    // Armored Head + Shield Frill + 3 Ivory Horns
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.4), armorMat);
    head.position.set(0.56, 0.68, 0);
    head.castShadow = true;
    bodyGroup.add(head);

    const frill = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.1, 12), frillMat);
    frill.rotation.z = Math.PI / 2 - 0.35;
    frill.position.set(0.36, 0.94, 0);
    frill.castShadow = true;
    bodyGroup.add(frill);

    for (const zHorn of [-0.15, 0.15]) {
      const browHorn = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.42, 8), ivoryMat);
      browHorn.rotation.z = -Math.PI / 2 + 0.22;
      browHorn.position.set(0.84, 0.88, zHorn);
      bodyGroup.add(browHorn);

      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeGlowMat);
      eye.position.set(0.62, 0.72, zHorn * 1.35);
      bodyGroup.add(eye);
    }
    const noseHorn = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.24, 8), ivoryMat);
    noseHorn.rotation.z = -0.35;
    noseHorn.position.set(0.8, 0.82, 0);
    bodyGroup.add(noseHorn);

    return { group, variant, bodyGroup, jawPivot: null, tailPivot, leftLeg, rightLeg };
  }

  // Variant: 'golem' (Ancient Prasasti Stone Monster)
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.9,
    metalness: 0.08,
  });
  const mossMat = new THREE.MeshStandardMaterial({
    color: 0x2d6a4f,
    roughness: 0.85,
    metalness: 0.02,
  });
  const magmaMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xf97316,
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.1,
  });

  const makeGolemLeg = (zOff: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.45, zOff);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.45, 0.24), stoneMat);
    leg.position.y = -0.225;
    leg.castShadow = true;
    pivot.add(leg);
    return pivot;
  };
  const leftLeg = makeGolemLeg(-0.2);
  const rightLeg = makeGolemLeg(0.2);
  bodyGroup.add(leftLeg, rightLeg);

  const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46, 0), stoneMat);
  torso.position.set(0, 0.84, 0);
  torso.castShadow = true;
  bodyGroup.add(torso);

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), magmaMat);
  core.position.set(0.32, 0.84, 0);
  bodyGroup.add(core);

  const mossCap = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.16, 0.52), mossMat);
  mossCap.position.set(0, 1.24, 0);
  bodyGroup.add(mossCap);

  for (const zEye of [-0.14, 0.14]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.1), magmaMat);
    eye.position.set(0.38, 1.05, zEye);
    const fist = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.24), stoneMat);
    fist.position.set(0.2, 0.64, zEye * 3.1);
    fist.castShadow = true;
    bodyGroup.add(eye, fist);
  }

  return { group, variant, bodyGroup, jawPivot: null, tailPivot: null, leftLeg, rightLeg };
}

export function createPrasastiBoxModel(
  questionNumber: number,
  answered: boolean,
  maxAnisotropy: number
): PrasastiRig {
  const group = new THREE.Group();

  const activeTex = createPrasastiFaceTexture(false, maxAnisotropy);
  const answeredTex = createPrasastiFaceTexture(true, maxAnisotropy);

  const activeMat = new THREE.MeshStandardMaterial({
    map: activeTex,
    roughness: 0.35,
    metalness: 0.45,
    emissive: 0x92400e,
    emissiveIntensity: 0.25,
  });

  const answeredMaterial = new THREE.MeshStandardMaterial({
    map: answeredTex,
    roughness: 0.75,
    metalness: 0.12,
  });

  const cubeMesh = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 1.05), answered ? answeredMaterial : activeMat);
  cubeMesh.castShadow = true;
  cubeMesh.receiveShadow = true;
  group.add(cubeMesh);

  // Corner gold trim frame
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    roughness: 0.3,
    metalness: 0.78,
  });
  const capTop = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.1, 1.14), rimMat);
  capTop.position.y = 0.54;
  const capBot = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.1, 1.14), rimMat);
  capBot.position.y = -0.54;
  group.add(capTop, capBot);

  // Subtle glowing aura box when unanswered
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: answered ? 0 : 0.2,
    depthWrite: false,
  });
  const haloMesh = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.26, 1.26), haloMat);
  group.add(haloMesh);

  // Floating #number sprite above box
  const badgeTex = createNumberBadgeTexture(`#${questionNumber}`, answered, maxAnisotropy);
  const spriteMat = new THREE.SpriteMaterial({
    map: badgeTex,
    transparent: true,
    depthWrite: false,
  });
  const badgeSprite = new THREE.Sprite(spriteMat);
  badgeSprite.position.set(0, 1.0, 0);
  badgeSprite.scale.set(1.15, 0.58, 1);
  group.add(badgeSprite);

  return { group, cubeMesh, haloMesh, badgeSprite, answeredMaterial };
}

export function createGemModel(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();

  const outerMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.08,
    metalness: 0.15,
    transmission: isSoftwareGl ? 0 : 0.75,
    transparent: true,
    opacity: isSoftwareGl ? 0.85 : 1,
    ior: 1.75,
    thickness: 0.8,
    clearcoat: 1.0,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
  });

  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), outerMat);
  crystal.scale.set(0.85, 1.25, 0.85);
  crystal.castShadow = true;
  group.add(crystal);

  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), innerMat);
  core.scale.set(0.85, 1.25, 0.85);
  group.add(core);

  return group;
}

export function createFinishMonumentModel(): FinishRig {
  const group = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x3f4e4f,
    roughness: 0.85,
    metalness: 0.08,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.22,
    metalness: 0.88,
  });

  // Stepped candi base grounded at y = 0
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.32, 2.2), stoneMat);
  step1.position.y = 0.16;
  step1.receiveShadow = true;
  step1.castShadow = true;

  const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 1.5), stoneMat);
  step2.position.y = 0.46;
  step2.receiveShadow = true;
  step2.castShadow = true;

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.1, 12), goldMat);
  pole.position.y = 2.6;
  pole.castShadow = true;

  const beaconMaterial = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.9,
    roughness: 0.18,
    metalness: 0.3,
  });
  const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), beaconMaterial);
  beaconMesh.position.y = 4.82;

  const bannerMaterial = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.65,
    metalness: 0.1,
    side: THREE.DoubleSide,
  });

  const bannerSegments: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.95, 0.05), bannerMaterial);
    seg.position.set(0.28 + i * 0.42, 4.05, 0);
    seg.castShadow = true;
    bannerSegments.push(seg);
    group.add(seg);
  }

  group.add(step1, step2, pole, beaconMesh);
  return { group, bannerSegments, beaconMesh, bannerMaterial, beaconMaterial };
}

export function populateJungleScenery(
  scene: THREE.Scene,
  worldMinX: number,
  worldMaxX: number
): () => void {
  const disposables: Array<{ dispose: () => void }> = [];

  // Distant volcanic & jungle ridges beyond path (no boxy indoor walls)
  const ridgeGeo = new THREE.ConeGeometry(16, 22, 7);
  const ridgeMat = new THREE.MeshStandardMaterial({
    color: 0x2d6a4f,
    roughness: 0.95,
    metalness: 0.0,
    flatShading: true,
  });
  disposables.push(ridgeGeo, ridgeMat);

  const ridgeCount = Math.max(10, Math.ceil((worldMaxX - worldMinX) / 24) + 4);
  const ridgeMesh = new THREE.InstancedMesh(ridgeGeo, ridgeMat, ridgeCount);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < ridgeCount; i++) {
    const x = worldMinX - 18 + i * 24 + ((i % 3) - 1) * 4;
    const z = -26 - (i % 4) * 9;
    const s = 0.85 + ((i * 37) % 100) / 140;
    dummy.position.set(x, 8.5 * s, z);
    dummy.rotation.set(0, i * 0.7, 0);
    dummy.scale.set(s * 1.3, s, s);
    dummy.updateMatrix();
    ridgeMesh.setMatrixAt(i, dummy.matrix);
    color.setHex(i % 2 === 0 ? 0x2d6a4f : 0x1b4332);
    ridgeMesh.setColorAt(i, color);
  }
  ridgeMesh.instanceMatrix.needsUpdate = true;
  if (ridgeMesh.instanceColor) ridgeMesh.instanceColor.needsUpdate = true;
  ridgeMesh.computeBoundingSphere();
  scene.add(ridgeMesh);

  // Tropical Jungle Trees (Trunks + Canopy via InstancedMesh)
  const treeCount = Math.max(24, Math.ceil((worldMaxX - worldMinX) / 5.5));
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.34, 4.2, 8);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    roughness: 0.9,
    metalness: 0.02,
  });
  const canopyGeo = new THREE.DodecahedronGeometry(1.7, 1);
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0x40916c,
    roughness: 0.8,
    metalness: 0.04,
  });
  disposables.push(trunkGeo, trunkMat, canopyGeo, canopyMat);

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCount);
  trunks.castShadow = true;
  canopies.castShadow = true;

  for (let i = 0; i < treeCount; i++) {
    const x = worldMinX - 10 + i * 5.6 + ((i % 5) - 2) * 0.9;
    // Keep playable lane z in [-1.8, 1.8] clear; place trees in background/mid-ground
    const z = -4.2 - (i % 5) * 2.9;
    const scaleVar = 0.85 + ((i * 29) % 30) / 100; // ±15% natural variation
    const trunkH = 4.2 * scaleVar;

    dummy.position.set(x, trunkH / 2, z);
    dummy.rotation.set(0, i * 0.9, ((i % 3) - 1) * 0.05);
    dummy.scale.set(scaleVar, scaleVar, scaleVar);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, trunkH + 0.6 * scaleVar, z);
    dummy.scale.set(scaleVar * 1.1, scaleVar * 0.9, scaleVar * 1.1);
    dummy.updateMatrix();
    canopies.setMatrixAt(i, dummy.matrix);

    color.setHex(i % 3 === 0 ? 0x52b788 : i % 3 === 1 ? 0x40916c : 0x2d6a4f);
    canopies.setColorAt(i, color);
  }
  trunks.instanceMatrix.needsUpdate = true;
  canopies.instanceMatrix.needsUpdate = true;
  if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
  trunks.computeBoundingSphere();
  canopies.computeBoundingSphere();
  scene.add(trunks, canopies);

  // Foreground & background moss boulders (InstancedMesh)
  const rockCount = Math.max(20, Math.ceil((worldMaxX - worldMinX) / 6.5));
  const rockGeo = new THREE.DodecahedronGeometry(0.65, 0);
  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x6b705c,
    roughness: 0.92,
    metalness: 0.04,
  });
  disposables.push(rockGeo, rockMat);

  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  rocks.receiveShadow = true;
  for (let i = 0; i < rockCount; i++) {
    const x = worldMinX - 8 + i * 6.5;
    const isFront = i % 4 === 0;
    const z = isFront ? 3.5 + (i % 3) * 0.7 : -2.6 - (i % 4) * 1.3;
    const s = 0.75 + ((i * 19) % 50) / 100;
    dummy.position.set(x, s * 0.35, z);
    dummy.rotation.set(i * 0.5, i * 1.1, 0);
    dummy.scale.set(s * 1.2, s * 0.75, s);
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
    color.setHex(i % 2 === 0 ? 0x6b705c : 0x52796f);
    rocks.setColorAt(i, color);
  }
  rocks.instanceMatrix.needsUpdate = true;
  if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
  rocks.computeBoundingSphere();
  scene.add(rocks);

  return () => {
    disposables.forEach((d) => d.dispose());
  };
}
