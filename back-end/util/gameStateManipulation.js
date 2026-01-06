exports.shuffle = (array) => {
    let currentIndex = array.length,  randomIndex;

    // While there remain elements to shuffle...
    while (currentIndex !== 0) {

        // Pick a remaining element...
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }

    return array;
}

exports.draw = (gameState) => {
    if (gameState.bag.length === 0 ) {
        gameState.bag = exports.shuffle(gameState.box)
        gameState.box = []
    }
    const tile = gameState.bag.shift()
    const newGameState = JSON.parse(JSON.stringify(gameState))
    return { tile, newGameState }
}