(() => {

const board = document.querySelector(".chess-board");

let selectedPawn = null;

// Supprimer les anciens ronds
function clearPossibleMoves() {
    board.querySelectorAll(".possible-move").forEach((cell) => {
        cell.classList.remove("possible-move");
    });
}

// Afficher les déplacements possibles
function showPossibleMoves(pawnCell) {
    const rows = [...board.querySelectorAll("tbody tr")];

    const fromRow = rows.indexOf(pawnCell.parentElement);
    const fromCol = [...pawnCell.parentElement.children].indexOf(pawnCell);

    // Case devant le pion
    if (fromRow >= 9) return;

    const oneCell = rows[fromRow + 1].children[fromCol];

     // Afficher les captures diagonales
    for (const offset of [-1, 1]) {
        const captureCol = fromCol + offset;

        if (captureCol < 1 || captureCol > 8) continue;

        const captureCell = rows[fromRow + 1].children[captureCol];
        const capturePiece = captureCell.querySelector("img");

        if (capturePiece && capturePiece.alt.includes("-blanc.png")) {
            captureCell.classList.add("possible-move");
        }
    }

    // Si la première case est occupée, aucun déplacement possible
    if (oneCell.querySelector("img")) return;

    oneCell.classList.add("possible-move");

    // Deux cases depuis la position initiale
    if (fromRow === 2) {
        const twoCell = rows[fromRow + 2].children[fromCol];

        if (!twoCell.querySelector("img")) {
            twoCell.classList.add("possible-move");
        }
    }

    if (oneCell.querySelector("img")) return;

    oneCell.classList.add("possible-move");

    if (fromRow === 2) {
        const twoCell = rows[fromRow + 2].children[fromCol];

        if (!twoCell.querySelector("img")) {
            twoCell.classList.add("possible-move");
        }
    }
}

board.addEventListener("click", (event) => {
const cell = event.target.closest("td");

if (!cell) return;

const piece = cell.querySelector("img");
    
if (piece && piece.alt.includes("pion-noir")) {
    if (selectedPawn) {
        selectedPawn.classList.remove("selected");
    }

    clearPossibleMoves();

    selectedPawn = cell;
    cell.classList.add("selected");

    showPossibleMoves(cell);
    return;
}

// Déplacer le pion sélectionné
if (selectedPawn) {

    event.stopImmediatePropagation();

    const rows = [...board.querySelectorAll("tbody tr")];
    const fromRow = rows.indexOf(selectedPawn.parentElement);

    const toRow = rows.indexOf(cell.parentElement);
    const fromCol = [...selectedPawn.parentElement.children].indexOf(selectedPawn);
    const toCol = [...cell.parentElement.children].indexOf(cell);
    const distance = toRow - fromRow;

    const isCapture = 
        distance === 1 && 
        Math.abs(toCol - fromCol) === 1 && 
        piece && 
        piece.alt.includes("-blanc.png");

    const middleCell = rows[fromRow + 1].children[fromCol];

    const middleRow = rows[fromRow + 1];

    if (
        fromCol === toCol &&
        (distance === 1 || (distance === 2 && fromRow === 2)) &&
        !piece &&
        (distance === 1 || !middleRow.children[fromCol].querySelector("img"))
        || (isCapture)
        ) {
            const pawn = selectedPawn.querySelector("img");

            if (isCapture) {
                piece.remove();
            }

            cell.appendChild(pawn);
        }

        selectedPawn.classList.remove("selected");
        selectedPawn = null;
        clearPossibleMoves();
    }
});

})();