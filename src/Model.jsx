
import React, { useRef } from 'react'
import {shaderMaterial, Sparkles, useTexture, useGLTF } from '@react-three/drei'
// import { ShaderMaterial } from 'three'
import portalVertexShader from './shaders/portal/vertex.glsl'
import portalFragmentShader from './shaders/portal/fragment.glsl'
import { extend, useFrame } from '@react-three/fiber'
// console.log(portalFragmentShader);
import * as THREE from 'three'

const PortalMaterial = shaderMaterial({
    uTime: 0,
    uColorStart: new THREE.Color('#ffffff'),
    uColorEnd: new THREE.Color('#000000'),
}, portalVertexShader, portalFragmentShader)

extend({ PortalMaterial: PortalMaterial })

export function Model(props) {

    const portalLightMaterial = useRef()

    useFrame((state, delta) => {
        const elapsedTime = state.clock.getElapsedTime()
        portalLightMaterial.current.uniforms.uTime.value = elapsedTime
    })

    const bakedTexture = useTexture('./model/baked.jpg')
    bakedTexture.flipY = false
    const { nodes, materials } = useGLTF('./model/portal.glb')
    return (
        <group {...props} dispose={null}>
            <mesh
                // castShadow
                // receiveShadow
                geometry={nodes.poleLightA.geometry}
                // material={nodes.poleLightA.material}
                position={nodes.poleLightA.position}
            >
                <meshBasicMaterial color="#ffffe5" />
            </mesh>
            <mesh
                // castShadow
                // receiveShadow
                geometry={nodes.portalLight.geometry}
                // material={nodes.portalLight.material}
                position={nodes.portalLight.position}
                rotation={nodes.portalLight.rotation}
            >
                {/* <shaderMaterial 
                    ref={portalLightMaterial}
                    vertexShader={portalVertexShader}
                    fragmentShader={portalFragmentShader}
                    uniforms={ {
                        uTime: { value: 0 },
                        uColorStart: { value: new THREE.Color('#ffffff') },
                        uColorEnd: { value: new THREE.Color('#000000') },
                    } }
                ></shaderMaterial> */}
                <portalMaterial ref={portalLightMaterial}></portalMaterial>
            </mesh>
            <mesh
                // castShadow
                // receiveShadow
                geometry={nodes.poleLightB.geometry}
                // material={nodes.poleLightB.material}
                position={nodes.poleLightB.position}
                rotation={nodes.poleLightB.rotation}
            >
                <meshBasicMaterial color="#ffffe5" />
            </mesh>
            <mesh
                // castShadow
                // receiveShadow
                geometry={nodes.baked.geometry}
            // material={nodes.baked.material}
            >
                <meshBasicMaterial map={bakedTexture} />
            </mesh>
            <Sparkles
                size={6}
                scale={[4, 2, 4]}
                position={[0, 1, 0]}
                speed={0.2}
                count={40}
            ></Sparkles>
        </group>
    )
}

useGLTF.preload('/portal.glb')