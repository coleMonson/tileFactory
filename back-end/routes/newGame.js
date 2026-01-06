const { format200req, formatReq } = require('../util/format')
const gamedb = require('../db/game')

exports.handle = (event, docClient) => {
    /* Request format
        {
            "game_id": "id made by player",
            "player_name": "id made by player"
        }
    */
    const body = JSON.parse(event.body)
    if (!body.game_id || !body.player_name) {
        console.log('missing body part')
        return formatReq('{"message": "missing body part"}', 403)
    }
    // todo: create dynamo db table stuff
    gamedb.addToTable(docClient, body.game_id, {
        currentPlayer: body.player_name,
        gameOver: false,
        players: [
            {
                name: body.player_name,
            }
        ]
    })

    return format200req(`{"message": "Game ${body.game_id} Created for ${body.player_name}!"}`)
}