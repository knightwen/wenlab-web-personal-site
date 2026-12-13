"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Bounds, Center, OrbitControls, useGLTF } from "@react-three/drei";

export function clearModel(src: string) {
  useGLTF.clear(src);
}

function BridgeModel({ src, onReady }: { src: string; onReady: (ready: boolean) => void }) {
  const { scene } = useGLTF(src);
  useEffect(() => { onReady(true); }, [scene, onReady]);
  return <primitive object={scene} />;
}

function ContextLoss({ onLoss }: { onLoss: () => void }) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    gl.domElement.addEventListener("webglcontextlost", onLoss);
    return () => gl.domElement.removeEventListener("webglcontextlost", onLoss);
  }, [gl, onLoss]);
  return null;
}

export default function ModelScene({ src, label, zh, revision }: { src: string; label: string; zh: boolean; revision: number }) {
  const [contextLost, setContextLost] = useState(false);
  const [ready, setReady] = useState(false);
  if (contextLost) throw new Error("WebGL context lost");

  return (
    <div className="model-canvas">
      <Canvas aria-label={label} frameloop="demand" dpr={[1, 1.75]}
        camera={{ position: [1, 0.85, 5], fov: 42 }}
        fallback={<p className="model-status" role="status">{zh ? "此设备不支持 WebGL。" : "WebGL is unavailable on this device."}</p>}>
        <ContextLoss onLoss={() => setContextLost(true)} />
        <ambientLight intensity={1.8} />
        <directionalLight position={[4, 8, 6]} intensity={2.2} />
        <OrbitControls makeDefault />
        <Suspense fallback={null}>
          <Bounds key={revision} fit clip observe margin={1.12}>
            <Center>
              <BridgeModel src={src} onReady={setReady} />
            </Center>
          </Bounds>
        </Suspense>
      </Canvas>
      {!ready && <p className="model-loading" role="status">{zh ? "加载中…" : "Loading model…"}</p>}
    </div>
  );
}
