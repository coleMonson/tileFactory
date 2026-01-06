const { format200req, formatReq } = require('../util/format')
const { shuffle } = require('../util/gameStateManipulation')
const gamedb = require('../db/game')

exports.handle = async (event, docClient) => {
    /* Request format
        {
            "game_id": "game id of game that should be started"
        }
    */
    const body = JSON.parse(event.body)
    if (!body.game_id) {
        console.log('missing body part')
        return formatReq('{"message": "missing body part"}', 403)
    }
    const gameState = await gamedb.getGame(docClient, body.game_id)
    gameState.gameStarted = true
    gameState.gameOver = false
    const numPlayers = gameState.players.length
    const numFactories = 1 + 2 * numPlayers

    // set up bag
    let bag = []
    for (let i = 1; i <= 5; i++) {
        for (let j = 0; j < 20; j++) {
            bag.push(i)
        }
    }
    bag = shuffle(bag)
    // set up factories
    gameState.factories = []
    for (let i = 0; i < numFactories; i++) {
        gameState.factories.push([])
        for (let j = 0; j < 4; j++) {
            gameState.factories[i].push(bag.shift())
        }
    }
    gameState.bag = bag
    gameState.floor = [0]
    gameState.box = []
    gameState.players = shuffle(gameState.players.map((player) => {
        return {
            name: player.name,
            score: 0,
            row1: [],
            row2: [],
            row3: [],
            row4: [],
            row5: [],
            broken: [],
            scoreboard: [
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0]
            ]
        }
    }))
    gameState.currentPlayer = gameState.players[0].name

    gamedb.addToTable(docClient, body.game_id, gameState)

    return format200req(JSON.stringify(
                {
                    message: `Game ${body.game_id} started for ${gameState.players.map((player => {
                        return player.name
                    }))}!`,
                    gameState: gameState
                }
            ))
}