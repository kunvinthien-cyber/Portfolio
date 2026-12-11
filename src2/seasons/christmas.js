function N(e, n, o, r = 0.035) {
  const l = new e.CatmullRomCurve3(n.map(([a, s, h = 0]) => new e.Vector3(a, s, h)))
  return new e.Mesh(new e.TubeGeometry(l, 32, r, 6, !1), o)
}
function Me(e, n) {
  const o = new e.Group(),
    r = new e.Mesh(new e.SphereGeometry(0.42, 16, 12), n.brown)
  ;(r.scale.set(1.35, 0.72, 0.72), (r.position.y = 0.26), o.add(r))
  const l = new e.Mesh(new e.CylinderGeometry(0.12, 0.21, 0.66, 12), n.brown)
  ;(l.position.set(0.42, 0.59, 0), (l.rotation.z = -0.43), o.add(l))
  const a = new e.Mesh(new e.SphereGeometry(0.2, 14, 10), n.tan)
  ;(a.scale.set(1.05, 0.82, 0.85), a.position.set(0.68, 0.86, 0), o.add(a))
  const s = new e.Mesh(new e.SphereGeometry(0.105, 12, 8), n.tan)
  ;(s.scale.set(1.3, 0.72, 0.8), s.position.set(0.83, 0.78, 0), o.add(s))
  const h = n.antler
  o.add(
    N(
      e,
      [
        [0.59, 0.97, 0],
        [0.53, 1.2, 0],
        [0.39, 1.29, 0],
      ],
      h,
      0.025,
    ),
    N(
      e,
      [
        [0.53, 1.16, 0],
        [0.63, 1.31, 0],
      ],
      h,
      0.021,
    ),
    N(
      e,
      [
        [0.74, 0.99, 0],
        [0.82, 1.2, 0],
        [0.96, 1.27, 0],
      ],
      h,
      0.025,
    ),
    N(
      e,
      [
        [0.82, 1.16, 0],
        [0.72, 1.31, 0],
      ],
      h,
      0.021,
    ),
  )
  for (const f of [-0.3, 0.42])
    for (const M of [-0.16, 0.16]) {
      const W = new e.Mesh(new e.CylinderGeometry(0.055, 0.035, 0.46, 8), n.brown)
      ;(W.position.set(f, -0.06, M), (W.rotation.z = f > 0 ? -0.1 : 0.12), o.add(W))
    }
  const b = new e.Mesh(new e.SphereGeometry(0.09, 12, 10), n.gold)
  return (b.position.set(0.38, 0.48, 0.12), o.add(b), o)
}
function Ae(e, n) {
  const o = new e.Group(),
    r = new e.Shape()
  ;(r.moveTo(-1.45, -0.05),
    r.quadraticCurveTo(-0.75, -0.38, 0.55, -0.22),
    r.quadraticCurveTo(1.25, -0.12, 1.42, 0.2),
    r.lineTo(1.23, 0.57),
    r.quadraticCurveTo(0.3, 0.23, -0.75, 0.42),
    r.lineTo(-1.3, 0.26),
    r.closePath())
  const l = new e.ExtrudeGeometry(r, {
    depth: 0.62,
    bevelEnabled: !0,
    bevelSegments: 3,
    bevelSize: 0.07,
    bevelThickness: 0.06,
  })
  ;(l.translate(0, 0, -0.31), o.add(new e.Mesh(l, n.red)))
  const a = new e.Mesh(new e.BoxGeometry(1.15, 0.17, 0.48), n.darkRed)
  ;(a.position.set(-0.03, 0.33, 0),
    o.add(a),
    o.add(
      N(
        e,
        [
          [-1.6, -0.45, 0.26],
          [-1.25, -0.68, 0.26],
          [0.7, -0.68, 0.26],
          [1.32, -0.33, 0.26],
        ],
        n.gold,
        0.045,
      ),
      N(
        e,
        [
          [-1.6, -0.45, -0.26],
          [-1.25, -0.68, -0.26],
          [0.7, -0.68, -0.26],
          [1.32, -0.33, -0.26],
        ],
        n.gold,
        0.045,
      ),
      N(
        e,
        [
          [-1.3, 0.25, 0],
          [-1.5, 0.65, 0],
          [-1.25, 0.92, 0],
        ],
        n.gold,
        0.035,
      ),
    ))
  const s = new e.Mesh(new e.SphereGeometry(0.48, 18, 14), n.red)
  ;(s.scale.set(0.8, 1.18, 0.85), s.position.set(-0.42, 0.7, 0), o.add(s))
  const h = new e.Mesh(new e.SphereGeometry(0.28, 16, 12), n.skin)
  ;(h.position.set(-0.39, 1.32, 0), o.add(h))
  const b = new e.Mesh(new e.SphereGeometry(0.26, 16, 12), n.white)
  ;(b.scale.set(0.92, 0.84, 0.9), b.position.set(-0.38, 1.15, 0.04), o.add(b))
  const f = new e.Mesh(new e.ConeGeometry(0.25, 0.58, 16), n.red)
  ;(f.position.set(-0.43, 1.72, 0), (f.rotation.z = -0.18), o.add(f))
  const M = new e.Mesh(new e.TorusGeometry(0.22, 0.06, 8, 18), n.white)
  ;(M.position.set(-0.43, 1.49, 0), (M.rotation.x = Math.PI / 2), o.add(M))
  const W = new e.Mesh(new e.SphereGeometry(0.075, 10, 8), n.white)
  ;(W.position.set(-0.48, 2.01, 0), o.add(W))
  const L = new e.Mesh(new e.BoxGeometry(0.54, 0.11, 0.72), n.gold)
  ;(L.position.set(-0.42, 0.53, 0), o.add(L))
  const D = N(
    e,
    [
      [0.5, 0.25, 0],
      [1.2, 0.18, 0],
      [1.78, 0.5, 0],
    ],
    n.gold,
    0.018,
  )
  return (o.add(D), o)
}
function Be(e, n, o) {
  const r = Pe((o - e) / (n - e))
  return r * r * (3 - 2 * r)
}
function Pe(e) {
  return Math.max(0, Math.min(1, e))
}
function pe(e, { width: n, depth: o, baseY: r, z: l, peaks: a, seed: s }) {
  const f = new Float32Array(5763),
    M = new Float32Array(f.length),
    W = [],
    L = new e.Color(2506336),
    D = new e.Color(15004159),
    m = new e.Color()
  for (let v = 0; v <= 16; v += 1) {
    const A = v / 16
    for (let Z = 0; Z <= 112; Z += 1) {
      const Y = v * 113 + Z,
        G = (Z / 112 - 0.5) * n,
        j = Math.sin(A * Math.PI) * 0.38 + 0.62
      let J = 0,
        c = 0
      a.forEach((I, K) => {
        const Q = (G - I.x) / I.width,
          $ = Math.exp(-Q * Q * 1.8),
          _ = 0.9 + Math.sin(G * 2.1 + s + K) * 0.06
        ;((J += I.height * $ * _), (c = Math.max(c, I.height * $)))
      })
      const B = Math.sin(G * 4.1 + A * 5.3 + s) * Math.sin(G * 8.7 - A * 3.8 + s * 1.7),
        F = (Math.sin(G * 2.7 + s) * Math.cos(A * 8 + s) * 0.075 + B * 0.09) * Math.min(c, 1),
        U = r + J * j + F,
        S = Y * 3
      ;((f[S] = G), (f[S + 1] = U), (f[S + 2] = l + A * o))
      const O = Be(r + c * 0.52, r + c * 0.82, U)
      m.copy(L).lerp(D, O)
      const g = 0.78 + 0.14 * Math.sin(G * 1.25 + s) + 0.08 * Math.cos(A * 6.4 + G * 0.72 + s)
      if (((M[S] = m.r * g), (M[S + 1] = m.g * g), (M[S + 2] = m.b * g), v < 16 && Z < 112)) {
        const I = Y + 112 + 1
        W.push(Y, I, Y + 1, Y + 1, I, I + 1)
      }
    }
  }
  const C = new e.BufferGeometry()
  ;(C.setAttribute('position', new e.BufferAttribute(f, 3)),
    C.setAttribute('color', new e.BufferAttribute(M, 3)),
    C.setIndex(W),
    C.computeVertexNormals(),
    C.computeBoundingSphere())
  const z = new e.Mesh(
    C,
    new e.MeshStandardMaterial({ vertexColors: !0, roughness: 0.94, metalness: 0.02 }),
  )
  return ((z.receiveShadow = !0), z)
}
function ze(e) {
  const n = new e.Shape(),
    o = 10
  for (let r = 0; r < o; r += 1) {
    const l = (r / o) * Math.PI * 2 - Math.PI / 2,
      a = r % 2 === 0 ? 0.19 : 0.082,
      s = Math.cos(l) * a,
      h = Math.sin(l) * a
    r === 0 ? n.moveTo(s, h) : n.lineTo(s, h)
  }
  return (
    n.closePath(),
    new e.ExtrudeGeometry(n, {
      depth: 0.045,
      bevelEnabled: !0,
      bevelSegments: 1,
      bevelSize: 0.018,
      bevelThickness: 0.018,
    })
  )
}
function Ie(e) {
  const n = new e.Shape()
  ;(n.moveTo(-0.88, 1.04), n.lineTo(0, 1.73), n.lineTo(0.88, 1.04), n.closePath())
  const o = new e.CatmullRomCurve3(
    [
      [-0.72, 1.02, 0.72],
      [-0.35, 1.17, 0.72],
      [0, 1.25, 0.72],
      [0.35, 1.17, 0.72],
      [0.72, 1.02, 0.72],
    ].map(([r, l, a]) => new e.Vector3(r, l, a)),
  )
  return {
    body: new e.BoxGeometry(1.7, 1.08, 1.2),
    gable: new e.ShapeGeometry(n),
    roof: new e.BoxGeometry(1.34, 0.15, 1.42),
    roofSnow: new e.BoxGeometry(1.39, 0.095, 1.47),
    door: new e.BoxGeometry(0.39, 0.78, 0.09),
    frame: new e.BoxGeometry(0.46, 0.46, 0.1),
    window: new e.BoxGeometry(0.32, 0.32, 0.055),
    mullion: new e.BoxGeometry(0.035, 0.33, 0.065),
    chimney: new e.BoxGeometry(0.23, 0.58, 0.25),
    chimneyCap: new e.BoxGeometry(0.31, 0.09, 0.33),
    wreath: new e.TorusGeometry(0.16, 0.037, 6, 14),
    bow: new e.SphereGeometry(0.065, 8, 6),
    garland: new e.TubeGeometry(o, 28, 0.014, 5, !1),
  }
}
function ke(e, n, o, r, l = 1) {
  const a = new e.Group()
  ;(a.position.set(r.x, r.y, r.z), a.scale.setScalar(l))
  const s = new e.Mesh(o.body, n.cabinWood)
  ;((s.position.y = 0.55), (s.castShadow = !0), (s.receiveShadow = !0), a.add(s))
  const h = new e.Mesh(o.gable, n.cabinEnd)
  ;((h.position.z = 0.607), (h.castShadow = !0), a.add(h))
  for (const m of [-1, 1]) {
    const C = m < 0 ? 0.69 : -0.69,
      z = new e.Mesh(o.roof, n.roof)
    ;(z.position.set(m * 0.48, 1.48, 0), (z.rotation.z = C), (z.castShadow = !0), a.add(z))
    const v = new e.Mesh(o.roofSnow, n.roofSnow)
    ;(v.position.set(m * 0.48, 1.58, 0), (v.rotation.z = C), (v.castShadow = !0), a.add(v))
  }
  const b = new e.Mesh(o.door, n.door)
  ;(b.position.set(0, 0.39, 0.65), a.add(b))
  for (const m of [-0.52, 0.52]) {
    const C = new e.Mesh(o.frame, n.trim)
    ;(C.position.set(m, 0.68, 0.646), a.add(C))
    const z = new e.Mesh(o.window, n.window)
    ;(z.position.set(m, 0.68, 0.708), a.add(z))
    const v = new e.Mesh(o.mullion, n.trim)
    ;(v.position.set(m, 0.68, 0.744), a.add(v))
  }
  const f = new e.Mesh(o.chimney, n.cabinEnd)
  ;(f.position.set(0.5, 1.7, -0.22), (f.castShadow = !0), a.add(f))
  const M = new e.Mesh(o.chimneyCap, n.trim)
  ;(M.position.set(0.5, 2.02, -0.22), a.add(M))
  const W = new e.Mesh(o.wreath, n.wreath)
  ;(W.position.set(0, 0.64, 0.716), a.add(W))
  const L = new e.Mesh(o.bow, n.red)
  ;(L.scale.set(1.4, 0.55, 0.65),
    L.position.set(0, 0.48, 0.73),
    a.add(L),
    a.add(new e.Mesh(o.garland, n.goldLight)))
  const D = new e.PointLight(16759117, 1.7, 4.8, 1.6)
  return (D.position.set(0, 0.82, 0.62), a.add(D), (a.userData.interiorLight = D), a)
}
function ue(e, n, o, r) {
  const a = new Float32Array(606),
    s = []
  for (let f = 0; f < 100; f += 1) {
    const M = f * 2
    s.push(M, M + 1, M + 2, M + 1, M + 3, M + 2)
  }
  const h = new e.BufferGeometry()
  ;(h.setAttribute('position', new e.BufferAttribute(a, 3)), h.setIndex(s))
  const b = new e.Mesh(
    h,
    new e.MeshBasicMaterial({
      color: n,
      transparent: !0,
      opacity: 0.15,
      depthWrite: !1,
      side: e.DoubleSide,
      blending: e.AdditiveBlending,
    }),
  )
  return ((b.userData.aurora = { phase: o, segments: 100 }), (b.position.z = r), b)
}
function xe(e, n) {
  const { phase: o, segments: r } = e.userData.aurora,
    l = e.geometry.attributes.position
  for (let a = 0; a <= r; a += 1) {
    const s = a / r,
      h = (s - 0.5) * 27,
      f =
        4.35 +
        (Math.sin(s * Math.PI * 3.2 + n * 0.16 + o) * 0.42 +
          Math.sin(s * Math.PI * 6.1 - n * 0.1 + o) * 0.17) *
          0.58,
      M = a * 6
    ;((l.array[M] = h),
      (l.array[M + 1] = f - 0.04),
      (l.array[M + 2] = 0),
      (l.array[M + 3] = h),
      (l.array[M + 4] = f + 0.24 + Math.sin(s * Math.PI) * 0.12),
      (l.array[M + 5] = 0))
  }
  ;((l.needsUpdate = !0), (e.material.opacity = 0.12 + (Math.sin(n * 0.25 + o) + 1) * 0.035))
}
function We(e, n) {
  const o = new e.Group(),
    r = {
      cabinWood: new e.MeshStandardMaterial({ color: 6833714, roughness: 0.78 }),
      cabinEnd: new e.MeshStandardMaterial({ color: 5519921, roughness: 0.82 }),
      roof: new e.MeshStandardMaterial({ color: 2703704, roughness: 0.72 }),
      roofSnow: new e.MeshStandardMaterial({ color: 15332863, roughness: 0.88 }),
      door: new e.MeshStandardMaterial({ color: 5388333, roughness: 0.72 }),
      trim: new e.MeshStandardMaterial({ color: 11633755, roughness: 0.56 }),
      window: new e.MeshStandardMaterial({
        color: 16762727,
        emissive: 16752437,
        emissiveIntensity: 1.65,
        roughness: 0.24,
      }),
      wreath: new e.MeshStandardMaterial({
        color: 2196055,
        emissive: 740141,
        emissiveIntensity: 0.15,
        roughness: 0.82,
      }),
      red: new e.MeshStandardMaterial({ color: 12921915, roughness: 0.4 }),
      goldLight: new e.MeshBasicMaterial({ color: 16766581 }),
    },
    l = pe(e, {
      width: 29,
      depth: 2,
      baseY: -5.65,
      z: -7.2,
      seed: 1.7,
      peaks: [
        { x: -12, width: 3.1, height: 1.5 },
        { x: -8.2, width: 3.5, height: 2.45 },
        { x: -3.2, width: 3.8, height: 1.9 },
        { x: 1.8, width: 3.6, height: 2.7 },
        { x: 7.5, width: 3.7, height: 1.95 },
        { x: 12, width: 3.1, height: 2.4 },
      ],
    }),
    a = pe(e, {
      width: 25,
      depth: 1.8,
      baseY: -5.65,
      z: -5,
      seed: 4.2,
      peaks: [
        { x: -10, width: 3.5, height: 1.1 },
        { x: -5.5, width: 3.4, height: 1.8 },
        { x: 0, width: 4, height: 1.2 },
        { x: 5.2, width: 3.6, height: 1.75 },
        { x: 10, width: 3.5, height: 1.2 },
      ],
    })
  ;((l.position.y = -0.4), (a.position.y = -0.25), o.add(l, a))
  const s = new e.Mesh(
    new e.SphereGeometry(1, 40, 16),
    new e.MeshStandardMaterial({ color: 13163757, roughness: 0.9 }),
  )
  ;(s.position.set(0, -5.42, -1.6), s.scale.set(15, 0.78, 2.5), (s.receiveShadow = !0), o.add(s))
  const h = new e.DirectionalLight(12179711, 1.05)
  ;(h.position.set(-5, 7, 4),
    (h.castShadow = n !== 'off'),
    h.shadow.mapSize.set(
      n === 'reduced' || window.innerWidth < 640 ? 512 : 1024,
      n === 'reduced' || window.innerWidth < 640 ? 512 : 1024,
    ),
    (h.shadow.camera.left = -15),
    (h.shadow.camera.right = 15),
    (h.shadow.camera.top = 9),
    (h.shadow.camera.bottom = -8),
    (h.shadow.camera.near = 0.5),
    (h.shadow.camera.far = 35),
    (h.shadow.bias = -4e-4),
    h.shadow.camera.updateProjectionMatrix(),
    o.add(h))
  const b = new e.MeshStandardMaterial({
      color: 15332351,
      emissive: 12836351,
      emissiveIntensity: 0.42,
      roughness: 0.92,
    }),
    f = new e.Mesh(new e.SphereGeometry(0.72, 32, 24), b)
  ;(f.position.set(8.3, 4.25, -8.6), o.add(f))
  const M = new e.MeshStandardMaterial({ color: 12176353, roughness: 1 })
  for (const [t, d, w] of [
    [-0.24, 0.18, 0.14],
    [0.19, -0.17, 0.19],
    [-0.08, -0.38, 0.09],
  ]) {
    const x = new e.Mesh(new e.SphereGeometry(w, 10, 8), M)
    ;(x.position.set(t, d, 0.67), f.add(x))
  }
  const W = new e.PointLight(10471679, 18, 25, 1.7)
  ;(W.position.copy(f.position), o.add(W))
  const L = new e.PointLight(16759383, 14, 14, 1.8)
  ;(L.position.set(-2.2, -2.35, 1), o.add(L))
  const D = Ie(e),
    m = [
      { x: -6.3, y: -4.28, z: -1.6, scale: 0.7 },
      { x: 0.1, y: -4.28, z: -0.8, scale: 0.96 },
      { x: 6.7, y: -4.28, z: -1.65, scale: 0.72 },
    ].map((t) => ke(e, r, D, t, t.scale))
  m.forEach((t) => o.add(t))
  const C = new e.Object3D(),
    z = new e.InstancedMesh(
      new e.CylinderGeometry(0.06, 0.06, 1.82, 8),
      new e.MeshStandardMaterial({ color: 7819061, roughness: 0.9 }),
      m.length * 6,
    )
  ;(m.forEach((t, d) => {
    for (let w = 0; w < 6; w += 1)
      (C.position.set(
        t.position.x,
        t.position.y + (0.13 + w * 0.18) * t.scale,
        t.position.z + 0.62 * t.scale,
      ),
        C.rotation.set(0, 0, Math.PI / 2),
        C.scale.setScalar(t.scale),
        C.updateMatrix(),
        z.setMatrixAt(d * 6 + w, C.matrix))
  }),
    (z.castShadow = !0),
    (z.receiveShadow = !0),
    o.add(z))
  const v = n === 'reduced' ? 6 : 9,
    A = []
  for (let t = 0; t < v; t += 1) {
    const d = -10.5 + (t / (v - 1)) * 21,
      w = 0.74 + ((t * 17) % 8) * 0.065,
      x = -4.45 + Math.sin(t * 2.1) * 0.13,
      V = -0.45 - ((t * 13) % 5) * 0.55
    A.push({ x: d, baseY: x, z: V, scale: w, phase: t * 0.7 })
  }
  const Z = new e.ConeGeometry(1, 1, 13, 1),
    Y = new e.MeshStandardMaterial({
      color: 1331774,
      emissive: 401428,
      emissiveIntensity: 0.25,
      roughness: 0.88,
    }),
    G = new e.InstancedMesh(Z, Y, A.length * 5)
  ;((G.castShadow = !0), (G.receiveShadow = !0))
  const j = new e.SphereGeometry(1, 10, 7),
    J = new e.MeshStandardMaterial({ color: 15069951, roughness: 0.8, flatShading: !0 }),
    c = new e.InstancedMesh(j, J, A.length * 15)
  c.castShadow = !0
  const B = new e.CylinderGeometry(0.09, 0.13, 1, 6),
    F = new e.MeshStandardMaterial({ color: 5388845, roughness: 0.92 }),
    U = new e.InstancedMesh(B, F, A.length),
    S = [16730713, 4186778, 4438783, 16765022, 16773071],
    O = new e.MeshStandardMaterial({
      color: 16777215,
      emissive: 16777215,
      emissiveIntensity: 1.7,
      roughness: 0.25,
      vertexColors: !0,
    }),
    g = new e.InstancedMesh(new e.SphereGeometry(0.052, 8, 6), O, A.length * 11 + m.length * 8),
    I = new e.InstancedMesh(
      new e.SphereGeometry(0.095, 10, 8),
      new e.MeshStandardMaterial({
        color: 16777215,
        emissive: 3678730,
        emissiveIntensity: 0.45,
        metalness: 0.42,
        roughness: 0.28,
        vertexColors: !0,
      }),
      A.length * 3,
    ),
    K = [],
    Q = new e.InstancedMesh(
      ze(e),
      new e.MeshStandardMaterial({
        color: 16766067,
        emissive: 16753950,
        emissiveIntensity: 1.5,
        metalness: 0.55,
        roughness: 0.3,
      }),
      A.length,
    ),
    $ = [],
    _ = new e.Object3D(),
    u = new e.Object3D(),
    ge = [-Math.PI / 3, 0, Math.PI / 3],
    R = [14235214, 4434152, 15973704]
  ;(A.forEach((t, d) => {
    const w = 1.35 * t.scale
    ;(_.position.set(t.x, t.baseY + w * 0.12, t.z),
      _.scale.setScalar(t.scale * 0.32),
      (_.scale.y = t.scale * 0.46),
      _.updateMatrix(),
      U.setMatrixAt(d, _.matrix),
      [
        { y: 0.35, h: 0.42, r: 0.46 },
        { y: 0.49, h: 0.4, r: 0.4 },
        { y: 0.63, h: 0.37, r: 0.34 },
        { y: 0.76, h: 0.33, r: 0.28 },
        { y: 0.87, h: 0.28, r: 0.21 },
      ].forEach((i, p) => {
        const k = t.baseY + w * i.y,
          y = w * i.r,
          P = w * i.h
        ;(u.position.set(t.x, k, t.z),
          u.scale.set(y, P, y),
          u.updateMatrix(),
          G.setMatrixAt(d * 5 + p, u.matrix),
          ge.slice(0, 3).forEach((X, q) => {
            const Ce = d * 15 + p * 3 + q
            ;(u.position.set(
              t.x + Math.cos(X) * y * 0.68,
              k - P * 0.12,
              t.z + Math.sin(X) * y * 0.7,
            ),
              u.rotation.set(0.12 * Math.sin(X), X, 0.16),
              u.scale.set(y * 0.44, w * 0.035, y * 0.15),
              u.updateMatrix(),
              c.setMatrixAt(Ce, u.matrix))
          }))
      }))
    const V = new e.Vector3(t.x, t.baseY + w * 1.08, t.z + 0.12)
    ;($.push({ position: V, scale: t.scale * 0.72, phase: t.phase }),
      Q.setColorAt(d, new e.Color(16766841)))
    for (let i = 0; i < 11; i += 1) {
      const p = i / 11,
        k = p * Math.PI * 4 + t.phase,
        y = w * (0.32 - p * 0.18),
        P = new e.Vector3(
          t.x + Math.cos(k) * y,
          t.baseY + w * (0.34 + p * 0.56),
          t.z + Math.sin(k) * y,
        ),
        X = S[(i + d) % S.length]
      ;(u.position.copy(P), u.scale.setScalar(0.78 + (i % 3) * 0.12), u.updateMatrix())
      const q = d * 11 + i
      ;(g.setMatrixAt(q, u.matrix),
        g.setColorAt(q, new e.Color(X)),
        K.push({ index: q, color: new e.Color(X), phase: t.phase + i }))
    }
    for (let i = 0; i < R.length; i += 1) {
      const p = 1 + i,
        k = t.phase + i * ((Math.PI * 2) / 3),
        y = w * (0.34 - p * 0.045)
      ;(u.position.set(
        t.x + Math.cos(k) * y,
        t.baseY + w * (0.49 + p * 0.15),
        t.z + Math.sin(k) * y,
      ),
        u.scale.setScalar(t.scale * 0.82),
        u.updateMatrix())
      const P = d * R.length + i
      ;(I.setMatrixAt(P, u.matrix), I.setColorAt(P, new e.Color(R[i])))
    }
  }),
    m.forEach((t, d) => {
      const w = t.position
      for (let x = 0; x < 8; x += 1) {
        const V = -0.68 + x * 0.195,
          i = x < 4 ? 1.08 - x * 0.04 : 0.93 - (x - 4) * 0.05,
          p = A.length * 11 + d * 8 + x
        ;(u.position.set(w.x + V * t.scale, w.y + i * t.scale, w.z + 0.74 * t.scale),
          u.scale.setScalar(0.72),
          u.updateMatrix(),
          g.setMatrixAt(p, u.matrix))
        const k = new e.Color(S[(x + d * 2) % S.length])
        ;(g.setColorAt(p, k), K.push({ index: p, color: k, phase: d * 2.4 + x * 0.57 }))
      }
    }),
    o.add(G, c, U, g, I, Q))
  const te = [],
    me = m.length * 5,
    E = new e.InstancedMesh(
      new e.SphereGeometry(0.16, 7, 6),
      new e.MeshBasicMaterial({ color: 13228520, transparent: !0, opacity: 0.32, depthWrite: !1 }),
      me,
    )
  ;(m.forEach((t, d) => {
    for (let w = 0; w < 5; w += 1)
      te.push({
        index: d * 5 + w,
        x: t.position.x + t.scale * (0.5 + Math.sin(w * 4.2) * 0.075),
        y: t.position.y + t.scale * 2.08,
        z: t.position.z - t.scale * 0.22,
        phase: d * 1.8 + w * 0.2,
      })
  }),
    o.add(E))
  const oe = n === 'reduced' ? 42 : 82,
    T = new Float32Array(oe * 3)
  for (let t = 0; t < oe; t += 1)
    ((T[t * 3] = (Math.random() - 0.5) * 27),
      (T[t * 3 + 1] = 0.8 + Math.random() * 7),
      (T[t * 3 + 2] = -8 + Math.random() * 2))
  const ne = new e.BufferGeometry()
  ne.setAttribute('position', new e.BufferAttribute(T, 3))
  const se = new e.Points(
    ne,
    new e.PointsMaterial({
      color: 14150143,
      size: 0.034,
      transparent: !0,
      opacity: 0.78,
      depthWrite: !1,
      blending: e.AdditiveBlending,
    }),
  )
  o.add(se)
  const ae = ue(e, 3790257, 0.2, -8.2),
    re = ue(e, 6723071, 2.5, -8.5)
  o.add(ae, re)
  const ye = new e.MeshStandardMaterial({
      color: 11323365,
      transparent: !0,
      opacity: 0.12,
      roughness: 1,
      depthWrite: !1,
    }),
    Se = new e.SphereGeometry(1, 12, 8),
    ie = []
  for (let t = 0; t < 3; t += 1) {
    const d = new e.Group(),
      w = 0.78 + t * 0.16
    for (let x = 0; x < 4; x += 1) {
      const V = new e.Mesh(Se, ye)
      ;(V.position.set((x - 1.5) * 0.38, Math.sin(x * 2) * 0.12, 0),
        V.scale.set(0.62, 0.19 + (x % 2) * 0.1, 0.24),
        d.add(V))
    }
    ;(d.position.set(-10 + t * 10, 2.6 + (t % 2) * 0.75, -6.5 - t * 0.45),
      d.scale.setScalar(w),
      ie.push(d),
      o.add(d))
  }
  function ce(t, d, w, x, V) {
    const i = new Float32Array(t * 3),
      p = new Float32Array(t)
    for (let P = 0; P < t; P += 1)
      ((i[P * 3] = (Math.random() - 0.5) * 24),
        (i[P * 3 + 1] = -4.8 + Math.random() * 11),
        (i[P * 3 + 2] = x + Math.random() * (V - x)),
        (p[P] = 0.45 + Math.random() * 0.85))
    const k = new e.BufferGeometry()
    k.setAttribute('position', new e.BufferAttribute(i, 3))
    const y = new e.Points(
      k,
      new e.PointsMaterial({
        color: 15398399,
        size: d,
        transparent: !0,
        opacity: w,
        depthWrite: !1,
        blending: e.AdditiveBlending,
      }),
    )
    return (o.add(y), { geometry: k, count: t, speeds: p })
  }
  const be =
      n === 'off'
        ? []
        : [
            ce(n === 'reduced' ? 54 : 125, 0.043, 0.76, 0.6, 2.6),
            ce(n === 'reduced' ? 32 : 76, 0.028, 0.52, -4.5, -1.6),
          ],
    ee = n === 'reduced' ? 12 : 24,
    H = new Float32Array(ee * 3),
    ve = new Float32Array(ee)
  for (let t = 0; t < ee; t += 1)
    ((H[t * 3] = (Math.random() - 0.5) * 20),
      (H[t * 3 + 1] = -3.8 + Math.random() * 6),
      (H[t * 3 + 2] = -1 + Math.random() * 3),
      (ve[t] = Math.random() * Math.PI * 2))
  const de = new e.BufferGeometry()
  de.setAttribute('position', new e.BufferAttribute(H, 3))
  const he = new e.Points(
    de,
    new e.PointsMaterial({
      color: 16767882,
      size: 0.075,
      transparent: !0,
      opacity: 0.68,
      depthWrite: !1,
      blending: e.AdditiveBlending,
    }),
  )
  o.add(he)
  const Ge = new e.Fog(7836853, 17, 42),
    le = new e.Color()
  let we = -1
  function fe({ width: t, height: d }) {
    const x = 18 * Math.tan((45 * Math.PI) / 360) * (t / Math.max(d, 1))
    o.scale.x = Math.max(0.52, x / 18)
  }
  return {
    group: o,
    fog: Ge,
    shadows: n !== 'off',
    resize: fe,
    update({ delta: t, elapsed: d }) {
      const x =
        18 * Math.tan((45 * Math.PI) / 360) * (window.innerWidth / Math.max(window.innerHeight, 1))
      ;(fe({ width: window.innerWidth, height: window.innerHeight }),
        be.forEach(({ geometry: i, count: p, speeds: k }) => {
          const y = i.attributes.position
          for (let P = 0; P < p; P += 1) {
            const X = P * 3
            ;((y.array[X + 1] -= t * k[P]),
              (y.array[X] += Math.sin(d * 0.65 + P) * t * 0.12),
              y.array[X + 1] < -5.6 &&
                ((y.array[X + 1] = 6.2),
                (y.array[X] = (Math.random() - 0.5) * Math.max(20, x + 8))))
          }
          y.needsUpdate = !0
        }),
        te.forEach((i) => {
          const p = (d * 0.17 + i.phase) % 1
          ;(u.position.set(i.x + Math.sin(d * 0.8 + i.phase) * p * 0.3, i.y + p * 1.25, i.z),
            u.scale.setScalar(0.2 + p * 1.15),
            u.updateMatrix(),
            E.setMatrixAt(i.index, u.matrix))
        }),
        (E.instanceMatrix.needsUpdate = !0),
        m.forEach((i, p) => {
          i.userData.interiorLight.intensity = 1.5 + Math.sin(d * 1.1 + p) * 0.22
        }))
      const V = Math.floor(d * 12)
      ;(V !== we &&
        ((we = V),
        K.forEach(({ index: i, color: p, phase: k }) => {
          const y = 0.76 + Math.max(0, Math.sin(d * 2.1 + k)) * 0.34
          ;(le.copy(p).multiplyScalar(y), g.setColorAt(i, le))
        }),
        (g.instanceColor.needsUpdate = !0)),
        $.forEach((i, p) => {
          ;(u.position.copy(i.position),
            u.rotation.set(0, 0, Math.sin(d * 0.5 + i.phase) * 0.08),
            u.scale.setScalar(i.scale * (0.9 + Math.sin(d * 2 + p) * 0.08)),
            u.updateMatrix(),
            Q.setMatrixAt(p, u.matrix))
        }),
        (Q.instanceMatrix.needsUpdate = !0),
        xe(ae, d),
        xe(re, d),
        (se.material.opacity = 0.58 + (Math.sin(d * 0.9) + 1) * 0.14),
        (he.material.opacity = 0.45 + (Math.sin(d * 1.2) + 1) * 0.12),
        ie.forEach((i, p) => {
          ;((i.position.x += t * (0.08 + p * 0.025)),
            i.position.x > x / 2 + 5 && (i.position.x = -x / 2 - 5))
        }))
    },
  }
}
function Le(e, { quality: n, santaFlybyState: o = 'idle' }) {
  const r = new e.Group(),
    l = {
      red: new e.MeshStandardMaterial({ color: 13048118, roughness: 0.34, metalness: 0.22 }),
      darkRed: new e.MeshStandardMaterial({ color: 8196133, roughness: 0.48 }),
      brown: new e.MeshStandardMaterial({ color: 7684897, roughness: 0.62 }),
      tan: new e.MeshStandardMaterial({ color: 12945995, roughness: 0.52 }),
      skin: new e.MeshStandardMaterial({ color: 16763281, roughness: 0.6 }),
      antler: new e.MeshStandardMaterial({ color: 15321225, roughness: 0.58 }),
      gold: new e.MeshStandardMaterial({
        color: 16765551,
        emissive: 12679699,
        emissiveIntensity: 0.38,
        metalness: 0.72,
        roughness: 0.26,
      }),
      white: new e.MeshStandardMaterial({ color: 16775402, roughness: 0.82 }),
      giftRed: new e.MeshStandardMaterial({ color: 14165826, roughness: 0.38 }),
      giftBlue: new e.MeshStandardMaterial({ color: 3704536, roughness: 0.4 }),
    },
    a = We(e, n)
  r.add(a.group)
  const s = new e.Group(),
    h = Ae(e, l)
  s.add(h)
  const b = Me(e, l)
  b.position.set(1.85, 0.14, 0.05)
  const f = Me(e, l)
  ;(f.scale.setScalar(0.78), f.position.set(3, -0.03, -0.2), s.add(b, f))
  const M = []
  for (let c = 0; c < 4; c += 1) {
    const B = new e.Group(),
      F = 0.2 + (c % 2) * 0.06,
      U = new e.Mesh(new e.BoxGeometry(F, F, F), c % 2 ? l.giftBlue : l.giftRed),
      S = new e.Mesh(new e.BoxGeometry(F * 0.2, F * 1.03, F * 1.03), l.gold)
    ;(B.add(U, S), B.position.set(-0.8 - c * 0.37, -0.55, 0.4 - (c % 2) * 0.3), s.add(B), M.push(B))
  }
  const W = new e.MeshBasicMaterial({
    color: 16766328,
    transparent: !0,
    opacity: 0.38,
    blending: e.AdditiveBlending,
  })
  s.add(
    N(
      e,
      [
        [-4.1, 0.18, -0.1],
        [-3.35, 0.42, -0.1],
        [-2.7, 0.25, -0.1],
        [-2.15, 0.46, -0.1],
      ],
      W,
      0.06,
    ),
  )
  const L = n === 'off' ? 0 : n === 'reduced' ? 24 : 56,
    D = new Float32Array(L * 3)
  for (let c = 0; c < L; c += 1)
    ((D[c * 3] = -4.5 + Math.random() * 2.3),
      (D[c * 3 + 1] = -0.15 + Math.random() * 1.1),
      (D[c * 3 + 2] = -0.3 + Math.random() * 0.6))
  const m = new e.BufferGeometry()
  m.setAttribute('position', new e.BufferAttribute(D, 3))
  const C = new e.Points(
    m,
    new e.PointsMaterial({
      color: 16767603,
      size: 0.09,
      transparent: !0,
      opacity: 0.9,
      depthWrite: !1,
      blending: e.AdditiveBlending,
    }),
  )
  ;(s.add(C), r.add(s))
  const z = n === 'off' ? 0 : n === 'reduced' ? 55 : 130,
    v = new Float32Array(z * 3)
  for (let c = 0; c < z; c += 1)
    ((v[c * 3] = (Math.random() - 0.5) * 18),
      (v[c * 3 + 1] = (Math.random() - 0.5) * 9),
      (v[c * 3 + 2] = -1 + Math.random() * 3))
  const A = new e.BufferGeometry()
  A.setAttribute('position', new e.BufferAttribute(v, 3))
  const Z = new e.Points(
    A,
    new e.PointsMaterial({
      color: 15398911,
      size: 0.055,
      transparent: !0,
      opacity: 0.72,
      depthWrite: !1,
    }),
  )
  r.add(Z)
  const Y = 10
  let G = 0,
    j = !1
  try {
    j = window.sessionStorage.getItem('seasonal-santa-flyby') === 'done'
  } catch (c) {
    console.warn('Could not persist the Santa flyby session state.', c)
  }
  function J(c) {
    o = c
    const B = c !== 'starting' && c !== 'playing' && c !== 'complete'
    ;((h.visible = B),
      (b.visible = B),
      (f.visible = B),
      M.forEach((F) => {
        F.visible = B
      }),
      (s.visible = c !== 'complete'),
      (c === 'playing' || c === 'fallback') && ((G = 0), c === 'fallback' && (j = !1)))
  }
  return (
    J(o),
    {
      group: r,
      environment: 'cinematic-winter-village',
      fog: a.fog,
      shadows: a.shadows,
      setSantaFlybyState: J,
      update({ delta: c, elapsed: B, animationsEnabled: F }) {
        a.update({ delta: c, elapsed: B })
        const U = 18 * Math.tan((45 * Math.PI) / 360),
          S = U * (window.innerWidth / Math.max(window.innerHeight, 1))
        if (o === 'complete') s.visible = !1
        else if (o === 'starting')
          ((s.visible = !0), s.position.set(-S / 2 - 5, 1.65, 0), s.scale.setScalar(0.82))
        else if (o === 'playing') {
          ;((s.visible = !0), (G = Math.min(G + c, Y)))
          const g = G / Y
          ;((s.position.x = -S / 2 - 5 + g * (S + 10)),
            (s.position.y = 1.65 + Math.sin(B * 1.2) * 0.2),
            s.scale.setScalar(0.82))
        } else if (!F && !j)
          (s.position.set(-S / 2 + 1.5, -U / 2 + 1.5, 0), s.scale.setScalar(0.24))
        else if (j) (s.position.set(-S / 2 + 1.5, -U / 2 + 1.5, 0), s.scale.setScalar(0.24))
        else if (((G += c), G < Y)) {
          const g = G / Y
          ;((s.position.x = -S / 2 - 5 + g * (S + 10)),
            (s.position.y = 1.65 + Math.sin(B * 1.2) * 0.2),
            s.scale.setScalar(0.82))
        } else {
          ;(s.position.set(-S / 2 + 1.5, -U / 2 + 1.5, 0), s.scale.setScalar(0.24), (j = !0))
          try {
            window.sessionStorage.setItem('seasonal-santa-flyby', 'done')
          } catch (g) {
            console.warn('Could not persist the completed Santa flyby.', g)
          }
        }
        M.forEach((g, I) => {
          const K = (B * 0.6 + I * 0.27) % 1
          ;((g.position.y = -0.45 - K * 2.3), (g.rotation.z = Math.sin(B * 1.4 + I) * 0.35))
        })
        const O = A.attributes.position
        for (let g = 0; g < z; g += 1) {
          const I = g * 3 + 1
          ;((O.array[I] -= c * (0.32 + (g % 5) * 0.09)),
            (O.array[g * 3] += Math.sin(B + g) * c * 0.08),
            O.array[I] < -4.8 && (O.array[I] = 4.8))
        }
        O.needsUpdate = !0
      },
    }
  )
}
export { Le as createScene }
