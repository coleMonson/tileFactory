const move = require("../routes/move")

move.handle({
    body: JSON.stringify({
    game_id: "1",
    game_state: {
        currentPlayer: 'player1',
        gameOver: false,
        gameStarted: true,
        players: [
            {
                name: 'player1',
                score: 0,
                row1: [1],
                row2: [1],
                row3: [2,2],
                row4: [3,3,3,3],
                row5: [4],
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
                row2: [2,2],
                row3: [],
                row4: [],
                row5: [],
                broken: [],
                scoreboard: [
                    [0, 2, 3, 0, 0],
                    [0, 0, 0, 0, 0],
                    [0, 0, 1, 2, 0],
                    [0, 0, 5, 0, 2],
                    [2, 0, 4, 0, 0]
                ]
            },
            {
                name: 'player3',
                score: 10,
                row1: [1],
                row2: [],
                row3: [],
                row4: [],
                row5: [],
                broken: [0],
                scoreboard: [
                    [0, 2, 3, 4, 5],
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
            [],
            [],
            [],
            []
        ],
        floor: [],
        bag: [1,2,3,4,1,2,3,4,1,2,3,4],
        box: [1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4,1,2,3,4]
    }
    })
}, {
    put: (params) => {
        console.log(params)
        return {
            promise: ()=>{ return 'yup' }
        }
    }
})

