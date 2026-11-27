type PiecesImagesType = {
	k: {
		w: string;
		b: string;
	};
	p: {
		w: string;
		b: string;
	};
	n: {
		w: string;
		b: string;
	};
	b: {
		w: string;
		b: string;
	};
	q: {
		w: string;
		b: string;
	};
	r: {
		w: string;
		b: string;
	};
};

const PiecesImages: PiecesImagesType = {
	k: {
		w: "https://www.chess.com/chess-themes/pieces/neo/150/wk.png",
		b: "https://www.chess.com/chess-themes/pieces/neo/150/bk.png",
	},
	p: {
		w: "https://www.chess.com/chess-themes/pieces/neo/150/wp.png",
		b: "https://www.chess.com/chess-themes/pieces/neo/150/bp.png",
	},
	n: {
		w: "https://www.chess.com/chess-themes/pieces/neo/150/wn.png",
		b: "https://www.chess.com/chess-themes/pieces/neo/150/bn.png",
	},
	b: {
		w: "https://www.chess.com/chess-themes/pieces/neo/150/wb.png",
		b: "https://www.chess.com/chess-themes/pieces/neo/150/bb.png",
	},
	r: {
		w: "https://www.chess.com/chess-themes/pieces/neo/150/wr.png",
		b: "https://www.chess.com/chess-themes/pieces/neo/150/br.png",
	},
	q: {
		w: "https://www.chess.com/chess-themes/pieces/neo/150/wq.png",
		b: "https://www.chess.com/chess-themes/pieces/neo/150/bq.png",
	},
};

const ReplayPiecesImages: PiecesImagesType = {
	k: { w: "/assets/pieces/replay/wk.svg", b: "/assets/pieces/replay/bk.svg" },
	p: { w: "/assets/pieces/replay/wp.svg", b: "/assets/pieces/replay/bp.svg" },
	n: { w: "/assets/pieces/replay/wn.svg", b: "/assets/pieces/replay/bn.svg" },
	b: { w: "/assets/pieces/replay/wb.svg", b: "/assets/pieces/replay/bb.svg" },
	r: { w: "/assets/pieces/replay/wr.svg", b: "/assets/pieces/replay/br.svg" },
	q: { w: "/assets/pieces/replay/wq.svg", b: "/assets/pieces/replay/bq.svg" },
};

export { PiecesImages, ReplayPiecesImages, type PiecesImagesType };
