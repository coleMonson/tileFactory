const { format200req, formatReq } = require('../util/format')
const gamedb = require('../db/game')

exports.handle = async (event, docClient) => {
    /* Request format
        {
            "game_id": "game id that wants joined",
            "player_name": "player id that's joining"
        }
    */
    const body = JSON.parse(event.body)
    if (!body.game_id || !body.player_name) {
        console.log('missing body part')
        return formatReq('{"message": "missing body part"}', 403)
    }
    const gameState = await gamedb.getGame(docClient, body.game_id)
    gameState.players.push({
        name: body.player_name
    })
    await gamedb.addToTable(docClient, body.game_id, gameState)

    return format200req(`{"message": "Game ${body.game_id} joined by ${body.player_name}!", "game_state": ${JSON.stringify(gameState)}`)

}