const { format200req, formatReq } = require('../util/format')
const { shuffle, draw } = require('../util/gameStateManipulation')
const gamedb = require('../db/game')

function scorePoints(row, col, scoreboard, tile) {
    scoreboard[row][col] = tile
    let score = 0
    let numCol = 1, above = row - 1, below = row + 1
    while (above >= 0) {
        if (scoreboard[above][col] !== 0) {
            numCol += 1
            above -= 1
        } else {
            break
        }
    }
    while (below < 5) {
        if (scoreboard[below][col] !== 0) {
            numCol += 1
            below += 1
        } else {
            break
        }
    }
    let numRow = 1, left = col - 1, right = col + 1
    while (left >= 0) {
        if (scoreboard[row][left] !== 0) {
            numRow += 1
            left -= 1
        } else {
            break
        }
    }
    while (right < 5) {
        if (scoreboard[row][right] !== 0) {
            numRow += 1
            right += 1
        } else {
            break
        }
    }
    // a lone row or column should not be counted
    if (numRow === 1 || numCol === 1) {
        score -= 1
    }
    score += numRow + numCol
    // check row
    if (numRow === 5) {
        score += 2
    }
    // check col
    if (numCol === 5) {
        score += 7
    }
    // check tile matches
    if (scoreboard.reduce((p,c) => { return p && c.indexOf(tile) !== -1 }, true)) {
        score += 10
    }
    return score
}

exports.handle = async (event, docClient) => {
    /* Proposed request format
        {
            "game_id": "game id where move is made"
            "game_state": "new game state"
        }
    */
    const body = JSON.parse(event.body)
    if (!body.game_id || !body.game_state) {
        console.log('missing body part')
        return formatReq('{"message": "missing body part"}', 403)
    }
    let gameState = body.game_state
    // check if round is over
    if (gameState.factories.reduce((p,c) => { return p && c.length === 0 }, true) && gameState.floor.length === 0) {
        // score points
        for (let playerIndex = 0; playerIndex < gameState.players.length; playerIndex++) {
            if (gameState.players[playerIndex].row1.length === 1) {
                const tile = gameState.players[playerIndex].row1[0]
                gameState.players[playerIndex].score += scorePoints(0, tile - 1, gameState.players[playerIndex].scoreboard, tile)
                gameState.players[playerIndex].scoreboard[0][tile - 1] = tile
                gameState.players[playerIndex].row1 = []
            }
            if (gameState.players[playerIndex].row2.length === 2) {
                const tile = gameState.players[playerIndex].row2[0]
                gameState.players[playerIndex].score += scorePoints(1, tile % 5, gameState.players[playerIndex].scoreboard, tile)
                gameState.players[playerIndex].scoreboard[1][tile % 5] = tile
                gameState.box.push(tile)
                gameState.players[playerIndex].row2 = []
            }
            if (gameState.players[playerIndex].row3.length === 3) {
                const tile = gameState.players[playerIndex].row3[0]
                gameState.players[playerIndex].score += scorePoints(2, (tile + 1) % 5, gameState.players[playerIndex].scoreboard, tile)
                gameState.players[playerIndex].scoreboard[2][(tile + 1) % 5] = tile
                gameState.box.push(tile)
                gameState.box.push(tile)
                gameState.players[playerIndex].row3 = []
            }
            if (gameState.players[playerIndex].row4.length === 4) {
                const tile = gameState.players[playerIndex].row4[0]
                gameState.players[playerIndex].score += scorePoints(3, (tile + 2) % 5, gameState.players[playerIndex].scoreboard, tile)
                gameState.players[playerIndex].scoreboard[3][(tile + 2) % 5] = tile
                gameState.box.push(tile)
                gameState.box.push(tile)
                gameState.box.push(tile)
                gameState.players[playerIndex].row4 = []
            }
            if (gameState.players[playerIndex].row5.length === 5) {
                const tile = gameState.players[playerIndex].row5[0]
                gameState.players[playerIndex].score += scorePoints(4, (tile + 3) % 5, gameState.players[playerIndex].scoreboard, tile)
                gameState.players[playerIndex].scoreboard[4][(tile + 3) % 5] = tile
                gameState.box.push(tile)
                gameState.box.push(tile)
                gameState.box.push(tile)
                gameState.box.push(tile)
                gameState.players[playerIndex].row5 = []
            }
        }

        // get next round ready
        // set current player
        gameState.currentPlayer = gameState.players.reduce((p, c) => {
            if (c.broken.indexOf(0) !== -1) {
                return c.name
            } else {
                return p
            }
        }, "error")
        // take care of broken tiles
        for (let i = 0; i < gameState.players.length; i++) {
            const numBroken = gameState.players[i].broken.length
            switch (numBroken) {
                case 7:
                    gameState.players[i].score -= 3
                case 6:
                    gameState.players[i].score -= 3
                case 5:
                    gameState.players[i].score -= 2
                case 4:
                    gameState.players[i].score -= 2
                case 3:
                    gameState.players[i].score -= 2
                case 2:
                    gameState.players[i].score -= 1
                case 1:
                    gameState.players[i].score -= 1
            }
            for (let  j = 0; j < numBroken; j++) {
                const tile = gameState.players[i].broken.shift()
                if (tile === 0) {
                    gameState.floor.push(tile)
                } else {
                    gameState.box.push(tile)
                }
            }
        }
        for (let i = 0; i < gameState.factories.length; i++) {
            for (let j = 0; j < 4; j++) {
                const { tile, newGameState } = draw(gameState)
                gameState = newGameState
                gameState.factories[i].push(tile)
            }
        }
        // check if game is over
        for (let playerIndex = 0; playerIndex < gameState.players.length; playerIndex++) {
            for (let rowIndex = 0; rowIndex < gameState.players[playerIndex].scoreboard.length; rowIndex++) {
                if (gameState.players[playerIndex].scoreboard[rowIndex].indexOf(0) === -1) {
                    gameState.gameOver = true
                    break
                }
            }
            if (gameState.gameOver === true) {
                break
            }
        }
    }
    await gamedb.addToTable(docClient, body.game_id, gameState)
    return format200req(JSON.stringify(
        {
            message: "move happened",
            gameState: gameState
        }
    ))
}