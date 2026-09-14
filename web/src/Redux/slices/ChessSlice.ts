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
        setOnlineGame: (state, action: PayloadAction<OnlineGame | null>) => {
            state.online = action.payload;
        },
        setGameResult: (state, action: PayloadAction<string>) => {
            if (state.online) {
                state.online.result = action.payload;
            }
        },
        setDrawOffer: (state, action: PayloadAction<"none" | "sent" | "received">) => {
            if (state.online) {
                state.online.drawOffer = action.payload;
            }
        },
    },
});

export const CHESS_ACTIONS = Slice.actions;
export type { OnlineGame };

export default Slice.reducer;
