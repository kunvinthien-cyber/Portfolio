function createHeartGeometry(THREE) {
  const shape = new THREE.Shape()
  shape.moveTo(0, -0.75)
  shape.bezierCurveTo(-0.2, -0.35, -1.05, 0.1, -0.92, 0.58)
  shape.bezierCurveTo(-0.78, 1.1, -0.16, 1.02, 0, 0.6)
  shape.bezierCurveTo(0.16, 1.02, 0.78, 1.1, 0.92, 0.58)
  shape.bezierCurveTo(1.05, 0.1, 0.2, -0.35, 0, -0.75)
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.06,
    bevelThickness: 0.06,
  })
}

function createPetalGeometry(THREE) {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.quadraticCurveTo(-0.32, 0.25, 0, 0.68)
  shape.quadraticCurveTo(0.35, 0.25, 0, 0)
  return new THREE.ShapeGeometry(shape)
}

export function createScene(THREE, { quality }) {
  const group = new THREE.Group()
  const heartGeometry = createHeartGeometry(THREE)
  const heartMaterials = [
    new THREE.MeshStandardMaterial({
      color: 0xff416d,
      emissive: 0x7d082b,
      emissiveIntensity: 0.42,
      roughness: 0.32,
      metalness: 0.16,
    }),
    new THREE.MeshStandardMaterial({
      color: 0xf58aae,
      emissive: 0x631c42,
      emissiveIntensity: 0.34,
      roughness: 0.4,
      metalness: 0.12,
    }),
  ]
  const heartCount = quality === 'off' ? 5 : quality === 'reduced' ? 7 : 11
  const hearts = []
  for (let index = 0; index < heartCount; index += 1) {
    const heart = new THREE.Mesh(heartGeometry, heartMaterials[index % heartMaterials.length])
    heart.scale.setScalar(0.19 + (index % 4) * 0.09)
    heart.position.set(
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6,
      -0.5 + Math.random() * 1.5,
    )
    heart.rotation.z = Math.random() * Math.PI
    heart.userData.baseX = heart.position.x
    heart.userData.baseY = heart.position.y
    heart.userData.phase = Math.random() * Math.PI * 2
    hearts.push(heart)
    group.add(heart)
  }

  const petalGeometry = createPetalGeometry(THREE)
  const petalMaterial = new THREE.MeshStandardMaterial({
    color: 0xffa3bf,
    emissive: 0x4c1026,
    emissiveIntensity: 0.2,
    side: THREE.DoubleSide,
    roughness: 0.54,
    transparent: true,
    opacity: 0.84,
  })
  const petalCount = quality === 'off' ? 0 : quality === 'reduced' ? 20 : 54
  const petals = []
  for (let index = 0; index < petalCount; index += 1) {
    const petal = new THREE.Mesh(petalGeometry, petalMaterial)
    petal.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 8,
      -1 + Math.random() * 2,
    )
    petal.scale.setScalar(0.08 + Math.random() * 0.12)
    petal.userData.speed = 0.2 + Math.random() * 0.35
    petal.userData.sway = Math.random() * Math.PI * 2
    petals.push(petal)
    group.add(petal)
  }

  return {
    group,
    update({ delta, elapsed }) {
      hearts.forEach((heart) => {
        heart.position.y =
          heart.userData.baseY + Math.sin(elapsed * 0.65 + heart.userData.phase) * 0.23
        heart.position.x =
          heart.userData.baseX + Math.sin(elapsed * 0.38 + heart.userData.phase) * 0.16
        heart.rotation.y = Math.sin(elapsed * 0.6 + heart.userData.phase) * 0.24
        heart.rotation.z += delta * 0.09
      })
      petals.forEach((petal) => {
        petal.position.y -= delta * petal.userData.speed
        petal.position.x += Math.sin(elapsed * 0.65 + petal.userData.sway) * delta * 0.22
        petal.rotation.y += delta * 0.7
        petal.rotation.z += delta * 0.35
        if (petal.position.y < -4.5) petal.position.y = 4.5
      })
    },
  }
}
