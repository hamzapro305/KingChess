import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { motion } from "framer-motion-3d";
import type { Color, PieceSymbol } from "chess.js";
import { useGesture } from "react-use-gesture";
import { CHESS_ACTIONS } from "@/Redux/slices/ChessSlice";
import { ARROW_ACTIONS } from "@/Redux/slices/ArrowSlice";
import { useAppDispatch, useAppSelector } from "@/Redux/Hooks";
import { FC, useMemo, useState } from "react";
import {
    ChessBoardHelper,
    CanvasCoordinator,
    ChessRulesHelper,
    SquareT,
} from "@/utils/Chess/Functions";
import { emitMoveMade } from "@/lib/moveEmitter";

type PieceImageProps = {
    boardSize: number;
    Sq: SquareT;
    item: { type: PieceSymbol; color: Color };
};

const PieceImageComp: FC<PieceImageProps> = ({
    Sq,
    boardSize,
    item,
}) => {
    const dispatch = useAppDispatch();
    const canvas = useThree((state) => state.gl.domElement);
    const pieceImage = useAppSelector((s) => s.ChessUI.pieceImages[item.type][item.color]);

    const {
        instance,
        squareSize,
        isPlayerWhite,
        online,
    } = useAppSelector((s) => s.Chess);

    const isMyTurn = online
        ? (instance.turn() === "w" && online.myColor === "white") ||
          (instance.turn() === "b" && online.myColor === "black")
        : true;

    const { loc } = Sq;

    const pieceTexture = useTexture(pieceImage);

    const pieceSize = squareSize - 4;

    /*
     * Calculate the center position of this square.
     * This is derived from row/col and board size,
     * so we don't need to store x/y inside SquareT.
     */
    const squarePosition = useMemo(
        () => ChessBoardHelper.getSquarePosition(Sq, boardSize),
        [Sq, boardSize]
    );

    const [position, setPosition] = useState<
        [number, number]
    >([
        squarePosition.x,
        squarePosition.y,
    ]);

    const resetPosition = () => {
        setPosition([
            squarePosition.x,
            squarePosition.y,
        ]);
    };

    const dragPosition = (dx: number, dy: number): [number, number] => {
        const { width, height } = canvas.getBoundingClientRect();
        return [
            squarePosition.x - (dx * boardSize) / width,
            squarePosition.y - (dy * boardSize) / height,
        ];
    };

    const bind: any = useGesture({
        onDragStart: ({ event }) => {
            if (event.button == 2) {
                return;
            }

            if (item.color !== instance.turn() || !isMyTurn || online?.result) {
                return;
            }

            dispatch(
                CHESS_ACTIONS.setSelected(loc)
            );
        },

        onDrag: ({
            movement: [mx, my],
            event
        }) => {
            if (event.buttons == 2) return;
            if (item.color !== instance.turn() || !isMyTurn || online?.result) {
                return;
            }

            setPosition(dragPosition(mx, my));
        },

        onDragEnd: ({
            movement: [mx, my],
            event
        }) => {
            if (event.button == 2) {
                resetPosition();
                return;
            }
            if (item.color !== instance.turn() || !isMyTurn || online?.result) {
                resetPosition();

                dispatch(
                    CHESS_ACTIONS.setSelected(null)
                );

                return;
            }

            /*
             * Final world position of the dragged piece.
             */
            const [x, y] = dragPosition(mx, my);

            /*
             * Find which chess square contains
             * the dropped position.
             */
            const square = CanvasCoordinator.checkSquareRange(
                isPlayerWhite,
                boardSize,
                x,
                y
            );

            /*
             * Dropped outside the board.
             */
            if (!square) {
                resetPosition();

                dispatch(
                    CHESS_ACTIONS.setSelected(null)
                );

                return;
            }

            /*
             * Piece was dropped on its original square.
             */
            if (square.loc === loc) {
                resetPosition();

                dispatch(
                    CHESS_ACTIONS.setSelected(null)
                );

                return;
            }

            /*
             * Check whether the move is legal.
             */
            if (
                ChessRulesHelper.isLegalMove(
                    loc,
                    instance,
                    square.loc
                )
            ) {
                const promotion = item.type === "p" && /[18]$/.test(square.loc) ? "q" : undefined;
                if (online) {
                    emitMoveMade(loc, square.loc, promotion);
                } else {
                    instance.move({ from: loc, to: square.loc, promotion });
                    dispatch(CHESS_ACTIONS.initChess(instance.fen()));
                }
                dispatch(ARROW_ACTIONS.clearArrows());
            }

            /*
             * Always reset local drag position.
             *
             * After a successful move, Redux will re-render
             * the piece using its new square position.
             */
            resetPosition();

            dispatch(
                CHESS_ACTIONS.setSelected(null)
            );
        }
    });

    return (
        <motion.mesh
            {...bind()}
            whileHover={{
                scale: 1.1,
            }}
            position={[
                position[0],
                position[1],
                -8,
            ]}
        >
            <boxGeometry
                args={[
                    pieceSize,
                    pieceSize,
                    1,
                ]}
            />

            <meshStandardMaterial
                map={pieceTexture}
                transparent
                alphaTest={0.1}
            />
        </motion.mesh>
    );
};

export default PieceImageComp;
