function createPumpkin(THREE, material, stemMaterial, faceMaterial, scale) {
  const pumpkin = new THREE.Group()
  const lobes = 7
  for (let index = 0; index < lobes; index += 1) {
    const angle = (index / lobes) * Math.PI * 2
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.43, 16, 12), material)
    lobe.scale.set(0.62, 0.9, 0.65)
    lobe.position.set(Math.sin(angle) * 0.19, 0, Math.cos(angle) * 0.19)
    pumpkin.add(lobe)
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.28, 8), stemMaterial)
  stem.position.y = 0.45
  stem.rotation.z = -0.15
  pumpkin.add(stem)

  const eyeGeometry = new THREE.ConeGeometry(0.1, 0.18, 3)
  const leftEye = new THREE.Mesh(eyeGeometry, faceMaterial)
  leftEye.position.set(-0.15, 0.08, 0.3)
  leftEye.rotation.z = Math.PI
  const rightEye = new THREE.Mesh(eyeGeometry, faceMaterial)
  rightEye.position.set(0.15, 0.08, 0.3)
  rightEye.rotation.z = Math.PI
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.035, 6, 12, Math.PI), faceMaterial)
  mouth.position.set(0, -0.17, 0.32)
  mouth.rotation.z = Math.PI
  pumpkin.add(leftEye, rightEye, mouth)
  pumpkin.scale.setScalar(scale)
  return pumpkin
}

function createBatGeometry(THREE) {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0.08)
  shape.quadraticCurveTo(-0.15, 0.42, -0.58, 0.38)
  shape.lineTo(-0.4, 0.12)
  shape.lineTo(-0.8, 0.2)
  shape.quadraticCurveTo(-0.6, -0.04, -0.36, -0.17)
  shape.lineTo(0, -0.05)
  shape.lineTo(0.36, -0.17)
  shape.quadraticCurveTo(0.6, -0.04, 0.8, 0.2)
  shape.lineTo(0.4, 0.12)
  shape.lineTo(0.58, 0.38)
  shape.quadraticCurveTo(0.15, 0.42, 0, 0.08)
  return new THREE.ShapeGeometry(shape)
}

export function createScene(THREE, { quality }) {
  const group = new THREE.Group()
  const pumpkinMaterial = new THREE.MeshStandardMaterial({
    color: 0xf47b24,
    emissive: 0x7d2805,
    emissiveIntensity: 0.38,
    roughness: 0.48,
  })
  const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x4b7138, roughness: 0.8 })
  const faceMaterial = new THREE.MeshBasicMaterial({ color: 0x32142d })
  const pumpkins = []
  const pumpkinCount = quality === 'reduced' ? 2 : 3
  for (let index = 0; index < pumpkinCount; index += 1) {
    const pumpkin = createPumpkin(
      THREE,
      pumpkinMaterial,
      stemMaterial,
      faceMaterial,
      index === 1 ? 0.72 : 0.92,
    )
    pumpkin.position.set((index - 1) * 2.7, -1.05 + (index % 2) * 0.5, 0.1)
    pumpkin.userData.baseY = pumpkin.position.y
    pumpkin.userData.phase = index * 1.7
    pumpkins.push(pumpkin)
    group.add(pumpkin)
  }

  const batCount = quality === 'off' ? 0 : quality === 'reduced' ? 4 : 9
  const batGeometry = createBatGeometry(THREE)
  const bats = []
  for (let index = 0; index < batCount; index += 1) {
    const bat = new THREE.Mesh(
      batGeometry,
      new THREE.MeshStandardMaterial({
        color: 0x191427,
        emissive: 0x3e1b5b,
        emissiveIntensity: 0.4,
        side: THREE.DoubleSide,
      }),
    )
    bat.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4.5, -0.1)
    bat.scale.setScalar(0.35 + Math.random() * 0.3)
    bat.userData.baseX = bat.position.x
    bat.userData.baseY = bat.position.y
    bat.userData.phase = Math.random() * Math.PI * 2
    bats.push(bat)
    group.add(bat)
  }

  const particleCount = quality === 'off' ? 0 : quality === 'reduced' ? 40 : 100
  const positions = new Float32Array(particleCount * 3)
  const particleColors = new Float32Array(particleCount * 3)
  const orange = new THREE.Color(0xff7629)
  const purple = new THREE.Color(0xc879ff)
  for (let index = 0; index < particleCount; index += 1) {
    positions[index * 3] = (Math.random() - 0.5) * 10
    positions[index * 3 + 1] = (Math.random() - 0.5) * 7
    positions[index * 3 + 2] = -1 + Math.random() * 2
    const color = index % 2 ? orange : purple
    particleColors[index * 3] = color.r
    particleColors[index * 3 + 1] = color.g
    particleColors[index * 3 + 2] = color.b
  }
  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3))
  group.add(
    new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        size: 0.075,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  )

  return {
    group,
    update({ delta, elapsed }) {
      pumpkins.forEach((pumpkin) => {
        pumpkin.position.y =
          pumpkin.userData.baseY + Math.sin(elapsed * 0.55 + pumpkin.userData.phase) * 0.12
        pumpkin.rotation.y = Math.sin(elapsed * 0.3 + pumpkin.userData.phase) * 0.18
      })
      bats.forEach((bat) => {
        bat.position.x = bat.userData.baseX + Math.sin(elapsed * 0.45 + bat.userData.phase) * 0.72
        bat.position.y = bat.userData.baseY + Math.sin(elapsed * 1.4 + bat.userData.phase) * 0.24
        bat.rotation.z = Math.sin(elapsed * 4 + bat.userData.phase) * 0.15
        bat.rotation.y = Math.sin(elapsed * 2.8 + bat.userData.phase) * 0.45
      })
      const positionsAttribute = particleGeometry.attributes.position
      for (let index = 0; index < particleCount; index += 1) {
        const yIndex = index * 3 + 1
        positionsAttribute.array[yIndex] += delta * (index % 2 ? 0.14 : -0.1)
        if (positionsAttribute.array[yIndex] > 3.8) positionsAttribute.array[yIndex] = -3.8
        if (positionsAttribute.array[yIndex] < -3.8) positionsAttribute.array[yIndex] = 3.8
      }
      positionsAttribute.needsUpdate = true
    },
  }
}
