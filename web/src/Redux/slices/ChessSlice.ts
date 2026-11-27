import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Chess, Square } from "chess.js";

const SIZE = 500;

type OnlineGame = {
    gameId: string;
    myColor: "white" | "black";
    opponentId: string;
    opponentName: string;
    result: string | null;
    drawOffer: "none" | "sent" | "received";
    moves: { san: string }[];
    revision: number;
    serverTime: number;
    receivedAt: number;
    turn: "white" | "black";
    whiteMs: number;
    blackMs: number;
    fen: string;
};

type ChessState = {
    instance: Chess;
    selected: Square | null;
    boardSize: number;
    squareSize: number;
    isPlayerWhite: boolean;
    online: OnlineGame | null;
};

const initialState: ChessState = {
    instance: new Chess(),
    selected: null,
    boardSize: SIZE,
    squareSize: SIZE / 8,
    isPlayerWhite: false,
    online: null,
};

const Slice = createSlice({
    name: "Chess",
    initialState,
    reducers: {
        initChess: (state, action: PayloadAction<string | undefined>) => {
            state.instance = new Chess(action.payload);
        },
        setSelected: (state, action: PayloadAction<Square | null>) => {
            state.selected = action.payload;
        },
        setIsPlayerWhite: (state, action: PayloadAction<boolean>) => {
            state.isPlayerWhite = action.payload;
        },
        undoMove: (state) => {
            state.instance.undo();
            state.instance = new Chess(state.instance.fen());
            state.selected = null;
        },
        resetGame: (state) => {
            state.instance = new Chess();
            state.selected = null;
            state.online = null;
        },
        syncOnlineGame: (state, action: PayloadAction<OnlineGame>) => {
            const online = action.payload;
            const previous = state.online;
            if (previous?.gameId === online.gameId && (
                online.revision < previous.revision ||
                (online.revision === previous.revision && online.serverTime < previous.serverTime)
            )) {
                return;
            }
            if (previous?.fen !== online.fen) {
                state.instance = new Chess(online.fen);
                state.selected = null;
            }
            state.isPlayerWhite = online.myColor === "white";
            state.online = online;
        },
    },
});

export const CHESS_ACTIONS = Slice.actions;
export type { OnlineGame };

export default Slice.reducer;
