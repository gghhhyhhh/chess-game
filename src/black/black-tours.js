(() => {

const board = document.querySelector(".chess-board");

let selectedRook = null;

function clearPossibleMoves() {
    board.querySelectorAll(".possible-move").forEach((cell) => {
        cell.classList.remove("possible-move");
    });
}

function showPossibleMoves(rookCell) {
    const rows = [...board.querySelectorAll("tbody tr")];
    const fromRow = rows.indexOf(rookCell.parentElement);
    const fromCol = [...rookCell.parentElement.children].indexOf(rookCell);
    const rook = rookCell.querySelector("img");
    const isBlack = rook.alt.includes("-noir");

    const directions = [
        [-1, 0], // Haut
        [1, 0],  // Bas
        [0, -1], // Gauche
        [0, 1]   // Droite
    ];

    directions.forEach(([rowDirection, colDirection]) => {
        let targetRow = fromRow + rowDirection;
        let targetCol = fromCol + colDirection;

        while (
            targetRow >= 1 &&
            targetRow < rows.length &&
            targetCol >= 1 &&
            targetCol <= 8
        ) {
            const targetCell = rows[targetRow].children[targetCol];
            const targetPiece = targetCell.querySelector("img");

            if (targetPiece) {
                const enemyPiece = isBlack
                    ? targetPiece.alt.includes("-blanc")
                    : targetPiece.alt.includes("-noir");

                if (enemyPiece) {
                    targetCell.classList.add("possible-move");
                }

                break;
            }

            targetCell.classList.add("possible-move");

            targetRow += rowDirection;
            targetCol += colDirection;
        }
    });
}

board.addEventListener("click", (event) => {
    const cell = event.target.closest("td");

    if (!cell) return;

    const piece = cell.querySelector("img");

    if (piece && piece.alt.includes("tour-noir")) {
        event.stopImmediatePropagation();
        clearPossibleMoves();

    if (selectedRook) {
        selectedRook.classList.remove("selected");
    }

        selectedRook = cell;
        cell.classList.add("selected");
        showPossibleMoves(cell);
        return;
    }

    if (!selectedRook) return;

    event.stopImmediatePropagation();
    
    if (!cell.classList.contains("possible-move")) return;

    const rook = selectedRook.querySelector("img");
    if (piece) {
        piece.remove();
    }
    cell.appendChild(rook);
    selectedRook.classList.remove("selected");
    selectedRook = null;
    clearPossibleMoves();
});

})();