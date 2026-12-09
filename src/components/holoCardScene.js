// Holographic foil-embossed card (holospot, MIT — src/vendor/holo.LICENSE). Loaded lazily.
import * as THREE from 'three'
import { Holo, shotCamera, shotRotation } from '../vendor/holo.js'

export async function mountHoloCard(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const size = () => { const r = host.getBoundingClientRect(); return [r.width, r.height] }
  renderer.setSize(...size())
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera()
  const holo = new Holo(renderer, { assets: '/holo/assets/', background: '#fdfdfc' })
  const q = new URLSearchParams(location.search).get('holo')
  window.__holoKit = holo
  const card = q ? holo.card({ material: q }) : holo.card({
    material: 'emboss',
    look: 'plain',
    settings: {
      'emboss.logo': '/favicon.png',
      'emboss.foil': 'rainbow',
      'emboss.width': 40,
      'emboss.x': 31.5,
      'emboss.y': 46,
      'dof.on': false,
    },
  })
  scene.add(card)
  const obj = holo.get(card)
  await Promise.race([obj.ready, new Promise((_, rej) => setTimeout(() => rej(new Error('holo timeout')), 20000))])

  const frame = () => { const [w, h] = size(); renderer.setSize(w, h); shotCamera(camera, obj, { aspect: w / h }) }
  frame()

  const rest = shotRotation(obj.pose)
  const target = { x: 0, y: 0 }, now = { x: 0, y: 0 }
  let t = 0
  const onMove = (e) => {
    const r = host.getBoundingClientRect()
    target.y = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)) * 20
    target.x = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)) * 16
  }
  const onLeave = () => { target.x = 0; target.y = 0 }
  window.addEventListener('pointermove', onMove, { passive: true })
  host.addEventListener('pointerleave', onLeave)
  window.addEventListener('resize', frame)

  let running = true
  renderer.setAnimationLoop(() => {
    if (!running) return
    t += 0.016
    // gentle idle sway so the foil shimmers even without a cursor (touch screens)
    const idleX = Math.sin(t * 0.7) * 4, idleY = Math.cos(t * 0.5) * 6
    now.x += (target.x + idleX - now.x) * 0.1
    now.y += (target.y + idleY - now.y) * 0.1
    card.rotation.set(rest.x + THREE.MathUtils.degToRad(now.x), rest.y + THREE.MathUtils.degToRad(now.y), rest.z, 'XYZ')
    holo.render(scene, camera)
  })

  return {
    pause: () => { running = false },
    resume: () => { running = true },
    dispose: () => {
      renderer.setAnimationLoop(null)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', frame)
      host.removeEventListener('pointerleave', onLeave)
      holo.dispose?.()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
