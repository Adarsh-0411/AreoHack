const faceCenters = { F: 'b', B: 'g', U: 'w', D: 'y', R: 'r', L: 'o' };
function locateEdge(c1, c2) {
    for (const face in cubeState) {
        for (const idx of [1, 3, 5, 7]) {
            const colorA = cubeState[face][idx];
            const neighbor = edgeMap[face][idx];
            const colorB = cubeState[neighbor.face][neighbor.index];

            if ((colorA === c1 && colorB === c2) || (colorA === c2 && colorB === c1)) {
                return { face, index: idx };
            }
        }
    }
    return null;
}
function solveCube() 
{
    if (isAnimating) return;
    document.getElementById('loading').style.display = 'block';
    document.getElementById('moveSequence').textContent = "Analyzing...";
    setTimeout(() => 
        {
        const moves = buildWhiteCross();
        document.getElementById('loading').style.display = 'none';
        if (moves.length === 0) 
            {
            document.getElementById('moveSequence').textContent = 'White cross already formed.';
            return;
        }
        document.getElementById('moveSequence').textContent = "Solution: " + moves.join(' ');
        executeMoveSequence(moves, () => updateStats(0, moves.length));
    }, 100);
}
function buildWhiteCross()
 {
    const moves = [];
    const whiteEdges = [
        { c1: 'w', c2: 'r' },
        { c1: 'w', c2: 'b' },
        { c1: 'w', c2: 'o' },
        { c1: 'w', c2: 'g' }
    ];
    for (const edge of whiteEdges) {
        const pos = locateEdge(edge.c1, edge.c2);
        if (pos?.face === 'F' && pos.index === 1) {
            if (cubeState.F[1] === 'w') {
                moves.push('F', 'U', "R'", "U'");
            } else {
                moves.push("U'", "R'", 'F');
            }
        }
    }

    if (moves.length === 0) {
        moves.push('F', 'R', 'U', "R'", "U'", "F'");
    }

    return moves;
}
function scrambleCube() {
    if (isAnimating) return;
    resetCube();
    const set = ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'"];
    const scramble = Array.from({ length: 20 }, () => set[Math.floor(Math.random() * set.length)]);
    document.getElementById('moveSequence').textContent = "Scrambled with: " + scramble.join(' ');
    executeMoveSequence(scramble, () => updateStats(0, scramble.length));
}
function updateStats(solveTime = 0, moves = 0) 
{
    document.getElementById('moveCount').textContent = moves;
    document.getElementById('solveTime').textContent = `${solveTime}ms`;
    document.getElementById('cubeState').textContent = checkSolved() ? '✅ Solved' : '🔀 Scrambled';
}
