const boardEL = document.querySelector('.chess-board');

const initBoard = () => [
    "tour-noir.png", "cavalier-noir.png", "fou-noir.png", "reine-noir.png", "roi-noir.png", "fou-noir.png", "cavalier-noir.png", "tour-noir.png",
    ...Array(8).fill("pion-noir.png"),
    ...Array(32).fill(""),
    ...Array(8).fill("pion-blanc.png"),
    "tour-blanc.png", "cavalier-blanc.png", "fou-blanc.png", "reine-blanc.png", "roi-blanc.png", "fou-blanc.png", "cavalier-blanc.png", "tour-blanc.png"
];

const renderBoard = () => {
    const pieces = initBoard();
    const rows = boardEL.querySelectorAll('tbody tr');
    let index = 0;

    rows.forEach((row, rowIndex) => {
        if (rowIndex === 0) return; // Skip the first row (column labels)
        const cells = row.querySelectorAll('td');
        cells.forEach(cell => {
            const piece = pieces[index++];
            const color = piece.endsWith('-noir.png') ? 'black' : 'white';
            const img = piece ? `<img src="../styles/img/${color}/${piece}" alt="${piece}" class="piece ${color}">` : '';
            cell.innerHTML = img;
        });
    });
};

renderBoard();