function createPetalGeometry(THREE) {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.bezierCurveTo(-0.2, 0.2, -0.3, 0.55, 0, 0.8)
  shape.bezierCurveTo(0.3, 0.55, 0.2, 0.2, 0, 0)
  return new THREE.ShapeGeometry(shape)
}

function addBranch(THREE, group, points, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
  const branch = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.035, 6, false), material)
  group.add(branch)
  return curve
}

export function createScene(THREE, { quality }) {
  const group = new THREE.Group()
  const branchMaterial = new THREE.MeshStandardMaterial({ color: 0x684b44, roughness: 0.85 })
  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x8fc99a,
    roughness: 0.74,
    side: THREE.DoubleSide,
  })
  const petalMaterial = new THREE.MeshStandardMaterial({
    color: 0xffc2d7,
    emissive: 0x531a35,
    emissiveIntensity: 0.16,
    roughness: 0.62,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
  })
  const branchGroup = new THREE.Group()

  const branches = [
    addBranch(
      THREE,
      branchGroup,
      [
        [-5.8, -3.2, -0.5],
        [-4.7, -1.5, -0.5],
        [-4.3, 0.2, -0.5],
        [-3.1, 1.65, -0.5],
      ],
      branchMaterial,
    ),
    addBranch(
      THREE,
      branchGroup,
      [
        [-4.5, -1.45, -0.4],
        [-3.1, -0.8, -0.4],
        [-2.4, 0.28, -0.4],
        [-1.4, 0.7, -0.4],
      ],
      branchMaterial,
    ),
    addBranch(
      THREE,
      branchGroup,
      [
        [-4.32, 0.2, -0.4],
        [-3.2, 0.35, -0.4],
        [-2.2, 1.25, -0.4],
      ],
      branchMaterial,
    ),
    addBranch(
      THREE,
      branchGroup,
      [
        [5.8, -3.1, -0.5],
        [4.5, -1.5, -0.5],
        [4.1, 0.15, -0.5],
        [3.1, 1.55, -0.5],
      ],
      branchMaterial,
    ),
    addBranch(
      THREE,
      branchGroup,
      [
        [4.5, -1.45, -0.4],
        [3.2, -0.68, -0.4],
        [2.4, 0.32, -0.4],
        [1.5, 0.76, -0.4],
      ],
      branchMaterial,
    ),
    addBranch(
      THREE,
      branchGroup,
      [
        [4.12, 0.16, -0.4],
        [3.1, 0.42, -0.4],
        [2.1, 1.18, -0.4],
      ],
      branchMaterial,
    ),
  ]

  const leafGeometry = new THREE.SphereGeometry(0.16, 10, 8)
  branches.forEach((branch, branchIndex) => {
    for (let index = 0; index < 14; index += 1) {
      const position = branch.getPoint((index + 1) / 16)
      const leaf = new THREE.Mesh(leafGeometry, index % 3 ? leafMaterial : petalMaterial)
      leaf.position.copy(position)
      leaf.position.x += (index % 2 ? 1 : -1) * (0.12 + (index % 4) * 0.06)
      leaf.rotation.z = branchIndex % 2 ? -0.6 : 0.6
      leaf.scale.set(0.55, 1.1, 0.45)
      branchGroup.add(leaf)
    }
  })
  group.add(branchGroup)

  const petalGeometry = createPetalGeometry(THREE)
  const petalCount = quality === 'off' ? 0 : quality === 'reduced' ? 26 : 70
  const petals = []
  for (let index = 0; index < petalCount; index += 1) {
    const petal = new THREE.Mesh(petalGeometry, petalMaterial)
    petal.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 8,
      -1 + Math.random() * 2,
    )
    petal.scale.setScalar(0.1 + Math.random() * 0.16)
    petal.userData.speed = 0.17 + Math.random() * 0.38
    petal.userData.phase = Math.random() * Math.PI * 2
    petals.push(petal)
    group.add(petal)
  }

  const count = quality === 'off' ? 0 : quality === 'reduced' ? 20 : 54
  const positions = new Float32Array(count * 3)
  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (Math.random() - 0.5) * 11
    positions[index * 3 + 1] = (Math.random() - 0.5) * 7
    positions[index * 3 + 2] = -1.5 + Math.random() * 2
  }
  const sparkleGeometry = new THREE.BufferGeometry()
  sparkleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  group.add(
    new THREE.Points(
      sparkleGeometry,
      new THREE.PointsMaterial({
        color: 0xffcbe0,
        size: 0.055,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  )

  return {
    group,
    update({ delta, elapsed, pointer }) {
      branchGroup.rotation.z = Math.sin(elapsed * 0.3) * 0.018
      petals.forEach((petal) => {
        petal.position.y -= delta * petal.userData.speed
        petal.position.x +=
          (Math.sin(elapsed * 0.48 + petal.userData.phase) * 0.17 + pointer.x * 0.08) * delta
        petal.rotation.y += delta * 0.65
        petal.rotation.z += Math.sin(elapsed + petal.userData.phase) * delta * 0.28
        if (petal.position.y < -4.5) petal.position.y = 4.5
      })
    },
  }
}
