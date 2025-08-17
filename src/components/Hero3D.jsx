import React from 'react'
import * as THREE from 'three'

export default function Hero3D(){
  const ref=React.useRef(null)
  React.useEffect(()=>{
    const canvas=ref.current; if(!canvas) return
    const scene=new THREE.Scene()
    const camera=new THREE.PerspectiveCamera(55, window.innerWidth/Math.max(420, window.innerHeight*0.6), .1, 100)
    camera.position.set(0,0.6,7)
    const renderer=new THREE.WebGLRenderer({canvas, antialias:true, alpha:true})
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
    const height=Math.max(420, window.innerHeight*0.6)
    renderer.setSize(window.innerWidth, height)
    scene.add(new THREE.AmbientLight(0x88aaff, .5))
    const key=new THREE.PointLight(0xffffff, 1, 50); key.position.set(6,4,8); scene.add(key)
    const rim=new THREE.PointLight(0x00bfff, .8, 50); rim.position.set(-6,-3,-6); scene.add(rim)

    const geo=new THREE.SphereGeometry(2, 96, 96)
    const c=document.createElement('canvas'); c.width=c.height=512
    const ctx=c.getContext('2d')
    const g=ctx.createRadialGradient(180,180,40,260,260,300)
    g.addColorStop(0,'#7cf1ff'); g.addColorStop(.45,'#00bfff'); g.addColorStop(1,'#0f1e3a')
    ctx.fillStyle=g; ctx.fillRect(0,0,512,512)
    const map=new THREE.CanvasTexture(c); map.anisotropy=4
    const mat=new THREE.MeshPhysicalMaterial({map, metalness:.05, roughness:.35, clearcoat:.6, clearcoatRoughness:.25, sheen:1, sheenColor:new THREE.Color(0x7cf1ff)})
    const sphere=new THREE.Mesh(geo,mat); scene.add(sphere)

    const ringGeo=new THREE.RingGeometry(2.6,3.4,128)
    const ringMat=new THREE.MeshBasicMaterial({color:0x00d5ff, side:THREE.DoubleSide, transparent:true, opacity:.85})
    const ring=new THREE.Mesh(ringGeo, ringMat); ring.rotation.x=Math.PI/2; scene.add(ring)

    const glowTex=(()=>{const cc=document.createElement('canvas'); cc.width=cc.height=128; const x=cc.getContext('2d'); const grd=x.createRadialGradient(64,64,10,64,64,64); grd.addColorStop(0,'rgba(124,241,255,.9)'); grd.addColorStop(.6,'rgba(124,241,255,.2)'); grd.addColorStop(1,'rgba(124,241,255,0)'); x.fillStyle=grd; x.fillRect(0,0,128,128); return new THREE.CanvasTexture(cc)})()
    for(let i=0;i<26;i++){ const s=.2+Math.random()*.6; const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex, color:0x7cf1ff, transparent:true, opacity:.5})); spr.position.set((Math.random()-.5)*8,(Math.random()-.5)*4,(Math.random()-.5)*8); spr.scale.set(s,s,1); scene.add(spr) }

    const onResize=()=>{ camera.aspect=window.innerWidth/Math.max(420, window.innerHeight*0.6); camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, Math.max(420, window.innerHeight*0.6)) }
    window.addEventListener('resize', onResize)

    let stop=false
    const animate=()=>{ if(stop) return; requestAnimationFrame(animate); const t=performance.now()*.0015; sphere.rotation.y+=.01; sphere.rotation.x=Math.sin(t)*.35; ring.rotation.z+=.006; ring.rotation.y=Math.sin(t*.7)*.25; renderer.render(scene,camera) }
    animate()
    return ()=>{ stop=true; window.removeEventListener('resize', onResize); renderer.dispose(); geo.dispose(); ringGeo.dispose() }
  },[])
  return <canvas ref={ref} aria-hidden="true"></canvas>
}
