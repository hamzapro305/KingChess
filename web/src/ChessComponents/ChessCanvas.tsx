"use client";

import { Canvas, events } from "@react-three/fiber";
import Board from "./Board";
import ArrowLayer from "./ArrowLayer";
import { useAppSelector } from "@/Redux/Hooks";
import PlaneForArrows from "./PlaneForArrows";

const boardEvents: typeof events = (store) => ({
  ...events(store),
  compute(event, state) {
    const { left, top, width, height } = state.gl.domElement.getBoundingClientRect();
    state.pointer.set(
      ((event.clientX - left) / width) * 2 - 1,
      1 - ((event.clientY - top) / height) * 2,
    );
    state.raycaster.setFromCamera(state.pointer, state.camera);
  },
});

export default function ChessCanvas() {
  const { boardSize } = useAppSelector((s) => s.Chess);
  const halfSize = boardSize / 2;

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="absolute inset-0 touch-none select-none"
    >
      <Canvas
        orthographic
        events={boardEvents}
        resize={{ offsetSize: true }}
        camera={{
          position: [0, 0, -1000],
          left: -halfSize,
          right: halfSize,
          top: halfSize,
          bottom: -halfSize,
          near: 0.1,
          far: 2000,
        }}
        gl={{
          alpha: true,
        }}
      >
        <Board />
        <ArrowLayer />
        <PlaneForArrows />
        <ambientLight intensity={0.8} position={[0, 0, 20]} />
        <directionalLight position={[10, 10, 5]} />
      </Canvas>
    </div>
  );
}
