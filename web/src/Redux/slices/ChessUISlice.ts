import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { PiecesImages, ReplayPiecesImages, type PiecesImagesType } from "@/utils/Chess/PieceImages";

type SquareColors = {
    light: string;
    dark: string;
    hover: string;
    legalMove: string;
    capture: string;
    check: string;
    selected: string;
};

type ChessUIState = {
    squareColors: SquareColors;
    pieceImages: PiecesImagesType;
};

const blueSquareColors: SquareColors = {
    light: "#EBF0FC",
    dark: "#4771D6",
    hover: "#c1e3f7",
    legalMove: "#c1e3f7",
    capture: "#ff0000",
    check: "#ff0000",
    selected: "#0000ff",
};

export const CHESS_CANVAS_THEMES = {
    defaultBlue: {
        squareColors: blueSquareColors,
        pieceImages: ReplayPiecesImages,
    },
    defaultBasic: {
        squareColors: {
            ...blueSquareColors,
            light: "#ffffff",
            dark: "#769656",
        },
        pieceImages: PiecesImages,
    },
} satisfies Record<string, ChessUIState>;

const initialState: ChessUIState = CHESS_CANVAS_THEMES.defaultBlue;

const ChessUISlice = createSlice({
    name: "ChessUI",
    initialState,
    reducers: {
        setCanvasTheme(_state, action: PayloadAction<keyof typeof CHESS_CANVAS_THEMES>) {
            return CHESS_CANVAS_THEMES[action.payload];
        },
        setSquareColors(state, action: PayloadAction<Partial<SquareColors>>) {
            Object.assign(state.squareColors, action.payload);
        },
        setPieceImages(state, action: PayloadAction<PiecesImagesType>) {
            state.pieceImages = action.payload;
        },
        resetChessUI: () => initialState,
    },
});

export const CHESS_UI_ACTIONS = ChessUISlice.actions;
export default ChessUISlice.reducer;
