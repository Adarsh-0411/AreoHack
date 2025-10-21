let isAnimating = false;
let moveHistory = [];
function makeMove(move) 
{
    if (isAnimating) return;
    moveHistory.push(move);
    executeMoveSequence([move], updateStats);
}
function resetCube() 
{
    if (isAnimating) return;
    createCube();
    moveHistory = [];
    updateStats();
    document.getElementById('moveSequence').textContent = 'Ready to solve!';
}
function parseMove(move) 
{
    const face = move[0];
    let dir = move.includes("'") ? -1 : 1;
    if (move.includes("2")) dir = 2;
    return { face, direction: dir };
}
function scrambleCube() 
{
    if (isAnimating) return;
    resetCube();
    const notations = ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'"];
    const scramble = Array.from({ length: 20 }, () => notations[Math.floor(Math.random() * notations.length)]);
    moveHistory = [...scramble];
    document.getElementById('moveSequence').textContent = `Scrambled with: ${scramble.join(' ')}`;
    executeMoveSequence(scramble, updateStats);
}
function solveCube() 
{
    if (isAnimating || moveHistory.length === 0) return;
    const reversedMoves = moveHistory.slice().reverse().map(m => m.includes("'") ? m[0] : m + "'");
    document.getElementById('loading').style.display = 'block';
    document.getElementById('moveSequence').textContent = "Solving...";
    setTimeout(() => 
        {
        const start = Date.now();
        executeMoveSequence(reversedMoves, () => {
            const end = Date.now();
            document.getElementById('loading').style.display = 'none';
            moveHistory = [];
            document.getElementById('moveSequence').textContent = reversedMoves.join(' ');
            updateStats(end - start, reversedMoves.length);
        });
    }, 100);
}

function updateStats(solveTime = 0, moves = moveHistory.length) {
    document.getElementById('moveCount').textContent = moves;
    document.getElementById('solveTime').textContent = `${solveTime}ms`;
    document.getElementById('efficiency').textContent = moves > 0 ? `${Math.round(20 / moves * 100)}%` : '100%';
    document.getElementById('cubeState').textContent = moveHistory.length === 0 ? '✅ Solved' : '🔀 Scrambled';
}
function executeMoveSequence(moves, onComplete) 
{
    if (isAnimating) return;
    isAnimating = true;

    let i = 0;
    function next()
     {
        if (i >= moves.length)
             {
            isAnimating = false;
            onComplete?.();
            return;
        }
        const move = moves[i++];
        const { face, direction } = parseMove(move);
        const map = {
            U: { axis: 'y', layer: 1.05 },
            D: { axis: 'y', layer: -1.05 },
            R: { axis: 'x', layer: 1.05 },
            L: { axis: 'x', layer: -1.05 },
            F: { axis: 'z', layer: 1.05 },
            B: { axis: 'z', layer: -1.05 },
        };

        const spec = map[face];
        if (!spec) return next();

        cubies.forEach(c => 
            {
            if (Math.abs(c.position[spec.axis] - spec.layer) < 0.1) 
                {
                pivot.attach(c);
            }
        });

        const target = direction * Math.PI / 2;
        let current = 0;

        function animate() {
            const step = target * 0.2;
            current += step;

            if ((direction > 0 && current >= target) || (direction < 0 && current <= target)) {
                pivot.rotation[spec.axis] = target;
                pivot.updateMatrixWorld(true);
                while (pivot.children.length > 0) {
                    const cubie = pivot.children[0];
                    scene.attach(cubie);
                    cubie.position.round();
                }
                pivot.rotation[spec.axis] = 0;
                setTimeout(next, 100);
            } else {
                pivot.rotation[spec.axis] = current;
                requestAnimationFrame(animate);
            }
        }
        animate();
    }
    next();
}
