import { Center, useGLTF, OrbitControls, Clone } from '@react-three/drei'
import { Model } from './Model'
// import { Color } from 'three'

export default function Experience() {
    // const model = useGLTF('./model/portal.glb')

    return <>
        <color args={['#030202']} attach="background" />

        <OrbitControls makeDefault />

        {/* <primitive object={model.scene}></primitive> */}


        {/* 
        <mesh scale={ 1.5 }>
            <boxGeometry />
            <meshNormalMaterial />
        </mesh> */}
        <Center>
            <Model />
        </Center>

    </>
}