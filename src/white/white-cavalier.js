(() => {

const board = document.querySelector(".chess-board");

let selectedKnight = null;

function clearPossibleMoves() {
    board.querySelectorAll(".possible-move").forEach((cell) => {
        cell.classList.remove("possible-move");
    });
}

function showPossibleMoves(knightCell) {
    const rows = [...board.querySelectorAll("tbody tr")];
    const fromRow = rows.indexOf(knightCell.parentElement);
    const fromCol = [...knightCell.parentElement.children].indexOf(knightCell);

    const moves = [
        [-2, -1],
        [-2, 1],
        [-1, -2],
        [-1, 2],
        [1, -2],
        [1, 2],
        [2, -1],
        [2, 1]
    ];

    moves.forEach(([rowOffset, colOffset]) => {
        const targetRow = fromRow + rowOffset;
        const targetCol = fromCol + colOffset;

        if (
            targetRow < 1 ||
            targetRow >= rows.length ||
            targetCol < 1 ||
            targetCol > 8
        ) {
            return;
        }

        const targetCell = rows[targetRow].children[targetCol];
        const targetPiece = targetCell.querySelector("img");

        // Case vide ou pièce noire
        if (
            !targetPiece ||
            targetPiece.alt.includes("-noir")
        ) {
            targetCell.classList.add("possible-move");
        }

    });
}

board.addEventListener("click", (event) => {
    const cell = event.target.closest("td");

    if (!cell) return;

    const piece = cell.querySelector("img");

    if (piece && piece.alt.includes("cavalier-blanc")) {

        event.stopImmediatePropagation();
        clearPossibleMoves();

        if (selectedKnight) {
            selectedKnight.classList.remove("selected");
        }
        selectedKnight = cell;
        cell.classList.add("selected");
        showPossibleMoves(cell);
        return;
    }

    if (!selectedKnight) return;

    event.stopImmediatePropagation();

    if (!cell.classList.contains("possible-move")) return;

    const knight = selectedKnight.querySelector("img");
    if (piece) {
        piece.remove();
    }
    cell.appendChild(knight);
    selectedKnight.classList.remove("selected");
    selectedKnight = null;
    clearPossibleMoves();
});

})();
