const { format200req, formatReq } = require('../util/format')
const gamedb = require('../db/game')

exports.handle = async (event, docClient) => {
    /* Proposed request format
        {
            "game_id": "game id that wants to be left",
            "player_name": "player id that's leaving"
        }
    */
    const body = JSON.parse(event.body)
    if (!body.game_id || !body.player_name) {
        console.log('missing body part')
        return formatReq('{"message": "missing body part"}', 403)
    }

    const gameState = await gamedb.getGame(docClient, body.game_id)
    const playerIndex = gameState.players.indexOf(body.player_name)
    if (playerIndex === -1) {
        return formatReq('{"message":"player not in game"}', 400)
    }
    gameState.players = gameState.players.splice(playerIndex,1)
    await gamedb.addToTable(docClient, body.game_id, gameState)

    return format200req(`{"message": "Game ${body.game_id} exited by ${body.player_name}!"}`)
}