(()=> {

const board = document.querySelector('.chess-board');

let selectedBishop = null;

function clearPossibleMoves() {
    board.querySelectorAll('.possible-move').forEach((cell) => {
        cell.classList.remove('possible-move');
    });
}

function showPossibleMoves(bishopCell) {
    const rows = [...board.querySelectorAll('tbody tr')];
    const fromRow = rows.indexOf(bishopCell.parentElement);
    const fromCol = [...bishopCell.parentElement.children].indexOf(bishopCell);

    const directions = [
        [-1, -1], // Haut gauche
        [-1, 1],  // Haut droite
        [1, -1],  // Bas gauche
        [1, 1]    // Bas droite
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

    if (piece && piece.alt.includes('fou-noir')) {

        event.stopImmediatePropagation(); // Empêche la propagation de l'événement pour éviter de déclencher d'autres gestionnaires d'événements
        clearPossibleMoves();

        if (selectedBishop) {
            selectedBishop.classList.remove('selected');
        }

        selectedBishop = cell;
        cell.classList.add('selected');
        showPossibleMoves(cell);
        return;
    }

    if (!selectedBishop) return;

    event.stopImmediatePropagation(); // Empêche la propagation de l'événement pour éviter de déclencher d'autres gestionnaires d'événements

    if (!cell.classList.contains('possible-move')) {
        return;
    }

    const bishop = selectedBishop.querySelector('img');

    if (piece) {
        piece.remove();
    }

    cell.appendChild(bishop);
    selectedBishop.classList.remove('selected');
    selectedBishop = null;
    clearPossibleMoves();
});

})();