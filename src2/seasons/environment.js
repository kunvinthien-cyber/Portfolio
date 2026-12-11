const PALETTES = {
  christmas: { sky: 0x071b3d, far: 0x17345f, near: 0x244d78, glow: 0xffc96b, accent: 0x55d9c2 },
  newyear: { sky: 0x090d2d, far: 0x1b2354, near: 0x292e68, glow: 0xffd36e, accent: 0x65d9ff },
  valentines: { sky: 0x260d2a, far: 0x542044, near: 0x73304e, glow: 0xffa2bd, accent: 0xff5c88 },
  halloween: { sky: 0x100d24, far: 0x302044, near: 0x493052, glow: 0xffa044, accent: 0xa77aff },
  spring: { sky: 0x17354a, far: 0x4c806f, near: 0x77a987, glow: 0xffd9e8, accent: 0x9ee5c0 },
  default: { sky: 0x07182c, far: 0x123b57, near: 0x15536b, glow: 0x67e8f9, accent: 0x818cf8 },
}

function material(THREE, color, emissive = 0x000000, intensity = 0.0, roughness = 0.86) {
  return new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: intensity, roughness, metalness: 0.04 })
}

function addMountain(THREE, group, x, width, height, z, color, seed = 0) {
  const points = []
  const steps = 28
  for (let i = 0; i <= steps; i += 1) {
    const px = -width / 2 + (i / steps) * width
    const envelope = Math.sin((i / steps) * Math.PI)
    const noise = Math.sin(i * 1.71 + seed) * 0.13 + Math.cos(i * 0.73 + seed) * 0.08
    points.push(new THREE.Vector2(px, -1.9 + envelope * height * (0.72 + noise)))
  }
  const shape = new THREE.Shape()
  shape.moveTo(-width / 2, -4.8)
  points.forEach((p) => shape.lineTo(p.x, p.y))
  shape.lineTo(width / 2, -4.8)
  shape.closePath()
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape, 36), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 }))
  mesh.position.set(x, 0, z)
  group.add(mesh)
  return mesh
}

function addPine(THREE, group, x, y, scale, color, snow = false) {
  const tree = new THREE.Group()
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.55, 7), material(THREE, 0x65402e))
  trunk.position.y = -0.36
  tree.add(trunk)
  for (let tier = 0; tier < 3; tier += 1) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42 - tier * 0.075, 0.82, 9), material(THREE, color, color, 0.12))
    cone.position.y = tier * 0.42
    tree.add(cone)
    if (snow) {
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.31 - tier * 0.055, 0.25, 9), material(THREE, 0xeaf6ff))
      cap.position.y = tier * 0.42 + 0.18
      tree.add(cap)
    }
  }
  tree.position.set(x, y, 0.25)
  tree.scale.setScalar(scale)
  group.add(tree)
  return tree
}

function addCabin(THREE, group, x, y, scale, palette) {
  const cabin = new THREE.Group()
  const wood = material(THREE, 0x5a3b38)
  const roof = material(THREE, 0xe7f2ff)
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.95, 0.8), wood)
  body.position.y = 0.18
  cabin.add(body)
  const roofShape = new THREE.Shape()
  roofShape.moveTo(-0.95, 0.55); roofShape.lineTo(0, 1.35); roofShape.lineTo(0.95, 0.55); roofShape.closePath()
  const roofMesh = new THREE.Mesh(new THREE.ShapeGeometry(roofShape), roof)
  roofMesh.position.z = 0.43
  cabin.add(roofMesh)
  const windowMat = material(THREE, 0xffd47a, 0xffa52e, 2.2, 0.3)
  for (const wx of [-0.45, 0.45]) {
    const window = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.3), windowMat)
    window.position.set(wx, 0.22, 0.42)
    cabin.add(window)
  }
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.5), material(THREE, 0x2c1d25))
  door.position.set(0, -0.05, 0.43)
  cabin.add(door)
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.45, 0.2), material(THREE, 0x473b46))
  chimney.position.set(0.48, 1.0, 0.1)
  cabin.add(chimney)
  cabin.position.set(x, y, 0.15)
  cabin.scale.setScalar(scale)
  cabin.userData.smokePhase = Math.random() * Math.PI * 2
  group.add(cabin)
  return cabin
}

function makeParticles(THREE, group, count, colors, size = 0.075) {
  const positions = new Float32Array(count * 3)
  const colorArray = new Float32Array(count * 3)
  const palette = colors.map((c) => new THREE.Color(c))
  const speeds = new Float32Array(count)
  const phases = new Float32Array(count)
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 17
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9
    positions[i * 3 + 2] = -1.2 + Math.random() * 1.5
    const c = palette[i % palette.length]
    colorArray.set([c.r, c.g, c.b], i * 3)
    speeds[i] = 0.12 + Math.random() * 0.35
    phases[i] = Math.random() * Math.PI * 2
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3))
  const points = new THREE.Points(geometry, new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending }))
  group.add(points)
  return { geometry, positions, speeds, phases, points }
}

export function createEnvironment(THREE, { theme, quality = 'full' }) {
  const palette = PALETTES[theme] || PALETTES.default
  const group = new THREE.Group()
  const animatedCount = quality === 'off' ? 0 : quality === 'reduced' ? 48 : 115
  const mountains = []
  addMountain(THREE, group, -4.7, 10.5, 3.7, -3.2, palette.far, 1)
  addMountain(THREE, group, 4.8, 11.5, 3.2, -3.0, palette.far, 4)
  addMountain(THREE, group, 0, 18, 2.15, -2.2, palette.near, 8)

  const trees = []
  const cabins = []
  const accents = []
  // Soft celestial focal points make each seasonal scene feel like a complete world.
  if (theme === 'christmas' || theme === 'halloween') {
    const moonMaterial = material(THREE, theme === 'christmas' ? 0xe7f2ff : 0xd9c9ff, theme === 'christmas' ? 0x9bcaff : 0x7b54b7, 0.85, 0.42)
    const moon = new THREE.Mesh(new THREE.SphereGeometry(theme === 'christmas' ? 0.82 : 0.72, 28, 22), moonMaterial)
    moon.position.set(6.35, 2.75, -1.65)
    group.add(moon)
    accents.push(moon)
    for (let i = 0; i < 28; i += 1) {
      const star = new THREE.Mesh(new THREE.SphereGeometry(0.018 + (i % 3) * 0.009, 6, 5), new THREE.MeshBasicMaterial({ color: i % 4 ? 0xd9edff : palette.glow, transparent: true, opacity: 0.65 }))
      star.position.set(-8 + ((i * 37) % 160) / 10, 1.1 + ((i * 19) % 34) / 10, -2.1)
      group.add(star)
      accents.push(star)
    }
  }
  if (theme === 'christmas') {
    for (let i = 0; i < 15; i += 1) trees.push(addPine(THREE, group, -8 + i * 1.15, -2.65 + (i % 3) * 0.12, 0.65 + (i % 4) * 0.1, i % 2 ? 0x155c52 : 0x1b6b58, true))
    cabins.push(addCabin(THREE, group, -3.4, -2.6, 0.86, palette), addCabin(THREE, group, 3.5, -2.62, 0.72, palette))
    for (let i = 0; i < 4; i += 1) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), material(THREE, [0xff5364, 0x54d9ff, 0xffd166, 0x70edb1][i], [0xff5364, 0x54d9ff, 0xffd166, 0x70edb1][i], 2.8))
      bulb.position.set(-0.7 + i * 0.45, -2.3 + (i % 2) * 0.23, 0.7)
      group.add(bulb); accents.push(bulb)
    }
  } else if (theme === 'newyear') {
    for (let i = 0; i < 13; i += 1) {
      const h = 0.7 + ((i * 7) % 13) / 10
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.65 + (i % 3) * 0.18, h, 0.55), material(THREE, i % 2 ? 0x202b59 : 0x303366, 0x151d45, 0.2))
      tower.position.set(-7.3 + i * 1.22, -3.2 + h / 2, -0.5)
      group.add(tower); accents.push(tower)
      for (let w = 0; w < 3; w += 1) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.09), material(THREE, 0xffd47a, 0xffb83d, 1.7))
        win.position.set(tower.position.x - 0.16 + (w % 2) * 0.27, tower.position.y - 0.2 + Math.floor(w / 2) * 0.3, -0.2)
        group.add(win); accents.push(win)
      }
    }
  } else if (theme === 'valentines') {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.09, 12, 64, Math.PI), material(THREE, 0xff759f, 0x8b174c, 0.8))
    arch.position.set(0, -0.65, -0.45); arch.rotation.z = Math.PI; group.add(arch); accents.push(arch)
    for (let i = 0; i < 9; i += 1) {
      const rose = new THREE.Group()
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.025, 0.75, 6), material(THREE, 0x34734d))
      stem.rotation.z = (i % 2 ? -1 : 1) * 0.16; stem.position.y = -0.25; rose.add(stem)
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), material(THREE, i % 2 ? 0xff6b94 : 0xd92f65, 0x761637, 0.55))
      bloom.scale.set(1, 0.72, 0.9); bloom.position.y = 0.18; rose.add(bloom)
      rose.position.set(-5.8 + i * 1.45, -3.1 + (i % 3) * 0.12, 0.3); rose.scale.setScalar(0.7 + (i % 2) * 0.18); group.add(rose); trees.push(rose)
    }
  } else if (theme === 'halloween') {
    for (let i = 0; i < 7; i += 1) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.4 + (i % 3) * 0.4, 0.7), material(THREE, 0x241d35))
      tower.position.set(-6.5 + i * 2.1, -2.65 + tower.geometry.parameters.height / 2, -0.1)
      group.add(tower); accents.push(tower)
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.8, 4), material(THREE, 0x171322))
      roof.position.set(tower.position.x, tower.position.y + 0.95, -0.1); roof.rotation.y = Math.PI / 4; group.add(roof); accents.push(roof)
      const window = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.3), material(THREE, 0xffa23e, 0xff641e, 2.4))
      window.position.set(tower.position.x, tower.position.y, 0.28); group.add(window); accents.push(window)
    }
  } else if (theme === 'spring') {
    for (let i = 0; i < 7; i += 1) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 2.2, 8), material(THREE, 0x745144))
      trunk.position.set(-6.3 + i * 2.1, -2.3, 0.05); trunk.rotation.z = (i % 2 ? -1 : 1) * 0.12; group.add(trunk); accents.push(trunk)
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.72, 14, 12), material(THREE, 0xffc7dc, 0x9a416b, 0.22))
      crown.position.set(trunk.position.x, -0.9, 0.05); crown.scale.set(1.15, 0.85, 0.72); group.add(crown); trees.push(crown)
    }
  } else {
    for (let i = 0; i < 8; i += 1) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.1 + (i % 3) * 0.55, 0.3), material(THREE, 0x123c57, 0x0c8da5, 0.6, 0.35))
      pillar.position.set(-6.5 + i * 1.85, -2.8 + pillar.geometry.parameters.height / 2, 0)
      group.add(pillar); accents.push(pillar)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 8, 24), material(THREE, 0x67e8f9, 0x22d3ee, 1.6))
      ring.position.set(pillar.position.x, pillar.position.y + 0.5, 0.22); group.add(ring); accents.push(ring)
    }
  }

  const particleColors = theme === 'christmas' ? [0xeaf7ff, 0xffd166, 0x8ce8ff] : theme === 'newyear' ? [0xffd166, 0xff65b5, 0x65d9ff] : theme === 'valentines' ? [0xff7da7, 0xffd4e2, 0xffffff] : theme === 'halloween' ? [0xffa044, 0xb58aff, 0xffd166] : theme === 'spring' ? [0xffd5e5, 0xfff1b8, 0x9de7c0] : [0x67e8f9, 0x818cf8, 0x9ee7ff]
  const particles = makeParticles(THREE, group, animatedCount, particleColors, theme === 'christmas' ? 0.055 : 0.07)
  const lights = []
  for (let i = 0; i < 9; i += 1) {
    const light = new THREE.PointLight(palette.glow, 0.45, 2.8)
    light.position.set(-7 + i * 1.75, -0.9 + Math.sin(i * 1.7) * 0.55, 1.3)
    group.add(light); lights.push(light)
  }

  return {
    group,
    update({ delta = 0, elapsed = 0, pointer = { x: 0, y: 0 }, animationsEnabled = true }) {
      if (!animationsEnabled) return
      particles.points.rotation.y = Math.sin(elapsed * 0.08) * 0.08
      for (let i = 0; i < animatedCount; i += 1) {
        const p = i * 3
        particles.positions[p + 1] -= delta * particles.speeds[i] * (theme === 'christmas' || theme === 'spring' ? 1 : 0.38)
        particles.positions[p] += Math.sin(elapsed * 0.45 + particles.phases[i]) * delta * 0.12 + pointer.x * delta * 0.025
        if (particles.positions[p + 1] < -4.7) particles.positions[p + 1] = 4.7
      }
      particles.geometry.attributes.position.needsUpdate = true
      trees.forEach((tree, i) => { tree.rotation.z = Math.sin(elapsed * 0.32 + i) * 0.018 })
      cabins.forEach((cabin) => { cabin.position.y += Math.sin(elapsed * 0.8 + cabin.userData.smokePhase) * delta * 0.008 })
      lights.forEach((light, i) => { light.intensity = 0.25 + (0.5 + 0.5 * Math.sin(elapsed * 1.8 + i * 1.7)) * 0.65 })
      if (theme === 'halloween') accents.forEach((object, i) => { if (object.isMesh && object.material?.emissive) object.material.emissiveIntensity = 0.3 + (0.5 + 0.5 * Math.sin(elapsed * 2 + i)) * 0.8 })
    },
  }
}
