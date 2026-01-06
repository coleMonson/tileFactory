const AWS = require('aws-sdk')
const newGame = require('./routes/newGame')
const joinGame = require('./routes/joinGame')
const checkGame = require('./routes/checkGame')
const leaveGame = require('./routes/leaveGame')
const move = require('./routes/move')
const startGame = require('./routes/startGame')
const { format200req, formatReq } = require('./util/format')

console.log('spinning up lambda')

AWS.config.update({
    region: "us-west-2"
})
const docClient = new AWS.DynamoDB.DocumentClient()


const exampleGameState = {
    currentPlayer: 'player1',
    gameOver: false,
    gameStarted: true,
    players: [
        {
            name: 'player1',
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
        },
        {
            name: 'player2',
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
        },
        {
            name: 'player3',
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
        },
        {
            name: 'player4',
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
    ],
    factories: [
        [1, 1, 2, 3],
        [3, 3, 1, 2],
        [1, 1, 2, 3],
        [1, 2, 3, 4],
        [5, 5, 1, 2],
        [1, 1, 2, 3],
        [3, 3, 1, 2],
        [5, 1, 2, 3],
        [1, 5, 5, 4]
    ],
    floor: [0],
    bag: [],
    box: []
}

exports.handler = async function handler(event) {
    console.log('received data:', event)
    if (event.path === '/health') {
        return format200req('{"message": "It\'s all good"}')
    } else if (event.path === '/new_game' && event.httpMethod === 'POST') {
        return newGame.handle(event, docClient)
    } else if (event.path === '/join_game' && event.httpMethod === 'POST') {
    return joinGame.handle(event, docClient)
    } else if (event.path === '/leave_game' && event.httpMethod === 'POST') {
    return leaveGame.handle(event, docClient)
    } else if (event.path === '/start_game' && event.httpMethod === 'POST') {
    return startGame.handle(event, docClient)
    } else if (event.path === '/check_game' && event.httpMethod === 'POST') {
    return checkGame.handle(event, docClient)
    } else if (event.path === '/move' && event.httpMethod === 'POST') {
    return move.handle(event, docClient)
    } else {
        return formatReq('{"message": "bad request"}', 403)
    }
}

// console.log(exports.handler({rawPath: '/game'}))