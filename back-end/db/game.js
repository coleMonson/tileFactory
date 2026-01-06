const TABLE_NAME = 'TileFactoryDB'


exports.addToTable = async (docClient, game_id, game_state) => {
    const params = {
        TableName: TABLE_NAME,
        Item: {
            "game_id": game_id,
            "game_state": JSON.stringify(game_state)
        }
    }
    console.log('Adding a new item...')
    const data = await docClient.put(params).promise()
    console.log('Item added:', data)
}

exports.getGame = async (docClient, game_id) => {
    const params = {
        TableName: TABLE_NAME,
        Key: {
            "game_id": game_id
        }
    };
    console.log('Getting item...')
    const data = await docClient.get(params).promise()
    console.log('Item:', data)
    return JSON.parse(data.Item.game_state)
}