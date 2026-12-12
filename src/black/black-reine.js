(() => {

const board = document.querySelector('.chess-board');

if (!board) return;

let selectedQueen = null;

function clearPossibleMoves() {
    board.querySelectorAll('.possible-move').forEach((cell) => {
        cell.classList.remove('possible-move');
    });
}

function showPossibleMoves(queenCell) {
    const rows = [...board.querySelectorAll('tbody tr')];
    const fromRow = rows.indexOf(queenCell.parentElement);
    const fromCol = [...queenCell.parentElement.children].indexOf(queenCell);

    const directions = [
        [-1, -1], // Haut gauche
        [-1, 1],  // Haut droite
        [1, -1],  // Bas gauche
        [1, 1],   // Bas droite
        [-1, 0],  // Haut
        [1, 0],   // Bas
        [0, -1],  // Gauche
        [0, 1]    // Droite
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
            const targetPiece = targetCell.querySelector('img');

            if (targetPiece) {
                const enemyPiece = targetPiece.alt.includes('-blanc');

                if (enemyPiece) {
                    targetCell.classList.add('possible-move');
                }
                break; // Arrêter la boucle si une pièce est rencontrée
            }

            targetCell.classList.add('possible-move');
            targetRow += rowDirection;
            targetCol += colDirection;
        }
    });
}

board.addEventListener('click', (event) => {
    const cell = event.target.closest('td');

    if (!cell) return;

    const piece = cell.querySelector('img');

    if (piece && piece.alt.includes('reine-noir')) {

    event.stopImmediatePropagation();

    clearPossibleMoves();

    if (selectedQueen) {
        selectedQueen.classList.remove('selected');
    }

    selectedQueen = cell;

    cell.classList.add('selected');

    showPossibleMoves(cell);

    return;
}

// Vérifier qu'une reine est sélectionnée
if (!selectedQueen) return;

event.stopImmediatePropagation();

// Vérifier que la destination est autorisée
if (!cell.classList.contains('possible-move')) return;

// Récupérer la reine
const queen = selectedQueen.querySelector('img');

// Capturer une pièce blanche
if (piece) {
    piece.remove();
}

// Déplacer la reine
cell.appendChild(queen);

selectedQueen.classList.remove('selected');
selectedQueen = null;

clearPossibleMoves();
});
})();