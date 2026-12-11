export function createScene(THREE, { quality }) {
  const group = new THREE.Group()
  const object = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.65, 1),
    new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.85,
      metalness: 0.3,
      roughness: 0.4,
      transparent: true,
      opacity: 0.8,
      wireframe: true,
    }),
  )
  group.add(object)

  const count = quality === 'off' ? 0 : quality === 'reduced' ? 140 : 500
  const positions = new Float32Array(count * 3)
  for (let index = 0; index < count; index += 1) {
    const radius = 3.2 + Math.random() * 5.8
    const theta = Math.random() * Math.PI * 2
    const vertical = Math.random() * 2 - 1
    const horizontal = Math.sqrt(1 - vertical * vertical)
    positions[index * 3] = radius * horizontal * Math.cos(theta)
    positions[index * 3 + 1] = radius * vertical
    positions[index * 3 + 2] = radius * horizontal * Math.sin(theta)
  }

  const particlesGeometry = new THREE.BufferGeometry()
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particles = new THREE.Points(
    particlesGeometry,
    new THREE.PointsMaterial({
      color: 0xa5f3fc,
      size: 0.12,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  )
  group.add(particles)

  return {
    group,
    update({ delta, elapsed, pointer }) {
      object.rotation.x += delta * 0.11
      object.rotation.y += delta * 0.16
      object.position.y = Math.sin(elapsed * 0.55) * 0.16
      particles.rotation.y += delta * 0.018
      particles.position.x += pointer.x * 0.0077 - particles.position.x * 0.00175
      particles.position.y += -pointer.y * 0.0056 - particles.position.y * 0.00175
    },
  }
}
