function createBurst(THREE, color, x, y, count) {
  const positions = new Float32Array(count * 3)
  for (let index = 0; index < count; index += 1) {
    const theta = Math.random() * Math.PI * 2
    const vertical = Math.random() * 2 - 1
    const horizontal = Math.sqrt(1 - vertical * vertical)
    positions[index * 3] = horizontal * Math.cos(theta)
    positions[index * 3 + 1] = vertical
    positions[index * 3 + 2] = horizontal * Math.sin(theta)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.PointsMaterial({
    color,
    size: 0.095,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const burst = new THREE.Group()
  burst.position.set(x, y, -0.5)
  burst.add(new THREE.Points(geometry, material))
  return { group: burst, material }
}

export function createScene(THREE, { quality }) {
  const group = new THREE.Group()
  const count = quality === 'off' ? 0 : quality === 'reduced' ? 42 : 110
  const colors = [0xffd166, 0xff4d8d, 0x62d9ff, 0xc892ff]
  const bursts = colors.map((color, index) =>
    createBurst(
      THREE,
      color,
      Math.cos(index * 1.57) * (1.3 + (index % 2) * 0.4),
      0.4 + Math.sin(index * 2.1) * 1.15,
      count,
    ),
  )

  bursts.forEach(({ group: burst }) => group.add(burst))
  const starMaterial = new THREE.MeshBasicMaterial({
    color: 0xffe6a3,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
  })
  const starGeometry = new THREE.OctahedronGeometry(0.12, 0)
  const stars = []
  for (
    let index = 0;
    index < (quality === 'off' ? 0 : quality === 'reduced' ? 8 : 18);
    index += 1
  ) {
    const star = new THREE.Mesh(starGeometry, starMaterial)
    star.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4.5, 0.2)
    star.userData.baseY = star.position.y
    stars.push(star)
    group.add(star)
  }

  const floatCount = quality === 'off' ? 0 : quality === 'reduced' ? 36 : 90
  const floatPositions = new Float32Array(floatCount * 3)
  for (let index = 0; index < floatCount; index += 1) {
    floatPositions[index * 3] = (Math.random() - 0.5) * 11
    floatPositions[index * 3 + 1] = (Math.random() - 0.5) * 7
    floatPositions[index * 3 + 2] = -1 + Math.random() * 2
  }
  const floatGeometry = new THREE.BufferGeometry()
  floatGeometry.setAttribute('position', new THREE.BufferAttribute(floatPositions, 3))
  group.add(
    new THREE.Points(
      floatGeometry,
      new THREE.PointsMaterial({
        color: 0xffd166,
        size: 0.065,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  )

  return {
    group,
    update({ elapsed }) {
      bursts.forEach(({ group: burst, material }, index) => {
        const phase = ((elapsed + index * 0.62) % 3.2) / 3.2
        burst.scale.setScalar(0.12 + phase * 1.45)
        material.opacity = Math.sin(phase * Math.PI) * 0.95
      })
      stars.forEach((star, index) => {
        star.rotation.x = elapsed * (0.25 + index * 0.012)
        star.rotation.y = elapsed * (0.45 + index * 0.01)
        star.position.y = star.userData.baseY + Math.sin(elapsed + index) * 0.15
      })
      const positions = floatGeometry.attributes.position
      for (let index = 0; index < floatCount; index += 1) {
        const yIndex = index * 3 + 1
        positions.array[yIndex] += 0.0015
        if (positions.array[yIndex] > 3.8) positions.array[yIndex] = -3.8
      }
      positions.needsUpdate = true
    },
  }
}
