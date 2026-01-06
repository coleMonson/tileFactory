const { format200req, formatReq } = require('../util/format')
const gamedb = require('../db/game')

exports.handle = async (event, docClient) => {
    /* Proposed request format
        {
            "game_id": "game id that we want to check state of"
        }
    */
    const body = JSON.parse(event.body)
    if (!body.game_id) {
        console.log('missing body part')
        return formatReq('{"message": "missing body part"}', 403)
    }
    const gameState = await gamedb.getGame(docClient, body.game_id)
    return format200req(`{"message": "Game ${body.game_id}", "game_state": ${JSON.stringify(gameState)}}`)

}