<template>
<div class="game">

  <div class="game-info" @click="newGame()">
    {{ gameInfo }}
  </div>

  <div class="main-view">

    <div class="player-mat" v-bind:class="isTakingTurn('Player 1')">
      <div class="player-tiles">
        <div class="line-grid">
          <div class="tile-grid" v-for="(line, Lindex) in lines" :key="Lindex">
            <div class="tile" v-for="(slot, index) in line" :key="index" @click="playSelectedTiles(Lindex, slot)" v-bind:class="paintSlot(slot)">
              <img :src="tilePaths[slot.tile.color]" v-if="slot.tile != 0" />
            </div>
          </div>
        </div>
        <div class="arrows">
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
        </div>
        <div class="tile-grid">
          <div class="tile" v-for="(tile, index) in tileMatBG" :key="index" v-bind:class="tileScored(index)">
            <img :src="tilePaths[tile]" />
          </div>
        </div>
      </div>
      <div class="overflow">
        <div class="overflow-grid">
          <div class="overflow-slot" v-for="(slot, index) in overflow" :key="index">
            <div class="overflow-label">{{ overflowLabels[index] }}</div>
            <div class="tile" @click="playSelectedTiles(-1, slot)" v-bind:class="paintSlot(slot)">
              <img :src="tilePaths[slot.tile.color]" v-if="slot.tile != 0" />
            </div>
          </div>
        </div>
        <div class="name-score">
          <div class="name">You</div>
          <div class="score">{{ score }}</div>
        </div>
      </div>
    </div>

    <div class="floor-factories">
      <div class="floor">
        <div v-for="(tile, index) in floor" :key="index" class="tile" v-bind:class="paintBorder(tile)">
          <img :src="tilePaths[tile.color]" @click="selectFloorTile(tile)" />
        </div>
      </div>
      <div class="factories">
        <div class="factory" v-for="(factory, Findex) in factories" :key="Findex">
          <div class="tile" v-for="(tile, index) in factory" :key="index" v-bind:class="paintBorder(tile)">
            <img :src="tilePaths[tile.color]" @click="selectFactoryTile(tile, Findex)" v-if="tile != 0" />
          </div>
        </div>
      </div>
    </div>

  </div>

  <div class="enemy-mats">
    <div class="player-mat enemy-mat" v-for="(player, Pindex) in otherPlayers" :key="Pindex" v-bind:class="isTakingTurn(player.name)">
      <div class="player-tiles enemy-tiles">
        <div class="line-grid">
          <div class="tile-grid" v-for="(line, Lindex) in player.lines" :key="Lindex">
            <div class="tile tile-xs" v-for="(slot, index) in line" :key="index" v-bind:class="paintEnemySlot(slot)">
              <img :src="tilePaths[slot.tile.color]" v-if="slot.tile != 0" />
            </div>
          </div>
        </div>
        <div class="arrows arrow-xs">
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
          <i class="fas fa-caret-right"></i>
        </div>
        <div class="tile-grid">
          <div class="tile tile-xs" v-for="(tile, index) in tileMatBG" :key="index" v-bind:class="enemyTileScored(Pindex, index)">
            <img :src="tilePaths[tile]" />
          </div>
        </div>
      </div>
      <div class="overflow overflow-xs">
        <div class="overflow-grid">
          <div class="overflow-slot" v-for="(slot, index) in player.overflow" :key="index">
            <div class="overflow-label label-xs">{{ overflowLabels[index] }}</div>
            <div class="tile tile-xs" v-bind:class="paintEnemySlot(slot)">
              <img :src="tilePaths[slot.tile.color]" v-if="slot.tile != 0" />
            </div>
          </div>
        </div>
        <div class="name-score name-score-xs">
          <div class="name">{{ player.name }}</div>
          <div class="score">{{ player.score }}</div>
        </div>
      </div>
    </div>
  </div>

</div>
</template>


<script>
import axios from 'axios';

export default {
  name: 'Game',
  data() {
    return {
      otherPlayers: [{
          name: 'Player 2',
          score: 8,
          lines: [],
          overflow: [],
          scoredTiles: [
            0, 0, 0, 1, 0,
            0, 0, 0, 1, 1,
            0, 0, 0, 1, 1,
            1, 0, 0, 0, 0,
            1, 0, 0, 0, 0,
          ]
        },
        {
          name: 'Player 3',
          score: 3,
          lines: [],
          overflow: [],
          scoredTiles: [
            1, 1, 0, 0, 0,
            1, 0, 0, 0, 0,
            1, 0, 0, 1, 0,
            0, 1, 0, 0, 1,
            1, 1, 1, 0, 1,
          ]
        },
        {
          name: 'Player 4',
          score: 2,
          lines: [],
          overflow: [],
          scoredTiles: [
            0, 1, 0, 0, 0,
            0, 0, 1, 0, 0,
            0, 0, 0, 0, 0,
            1, 1, 1, 0, 0,
            0, 0, 1, 1, 0,
          ]
        }
      ],
      takingTurn: 'Player 1', // who's turn is it?
      myTurn: true, // is it the client's turn?
      score: 14, // will be moved to local player properties later

      selection: [], // list of selected tiles
      factorySelection: -1, // index
      lines: [],
      overflow: [],
      floor: [],
      factories: [],
      scoredTiles: [ // 1 if scored, 0 if not scored
        1, 1, 0, 1, 0,
        1, 0, 0, 0, 0,
        0, 0, 0, 0, 0,
        1, 0, 0, 0, 0,
        0, 1, 1, 0, 0,
      ],
      tileMatBG: [ // maps background images to tileMat
        1, 2, 3, 4, 5,
        5, 1, 2, 3, 4,
        4, 5, 1, 2, 3,
        3, 4, 5, 1, 2,
        2, 3, 4, 5, 1,
      ],
      overflowLabels: [
        -1, -1, -2, -2, -2, -3, -3
      ],
      tilePaths: [
        "/images/player1.png",
        "/images/red.png",
        "/images/pink.png",
        "/images/yellow.png",
        "/images/green.png",
        "/images/blue.png"
      ],
      audioEnabled: true,
      audio: {
        select: new Audio('/audio/tile_select.mp3'),
        unselect: new Audio('/audio/tile_unselect.mp3'),
        shuffle: new Audio('/audio/shuffle.mp3'),
      },
    }
  },
  created() {
    this.initializeMultiplayerTestData();
    //console.log(screen.width);

    // randomly generate factories
    let numFactories = 9;
    for (let i = 0; i < numFactories; ++i) { // add random tiles to factories
      let factory = [];
      for (let j = 0; j < 4; ++j) {
        let tile = {
          color: Math.floor(Math.random() * 5) + 1,
          selected: false
        }
        factory.push(tile);
      }
      this.factories.push(factory);
    }

    this.floor.push({ // add first player tile to floor
      color: 0,
      selected: false
    });

    for (let i = 0; i < 5; i++) { // init line slots
      let line = [];
      for (let j = 0; j < i + 1; j++) {
        let slot = {
          playable: false,
          tile: 0
        }
        line.push(slot);
      }
      this.lines.push(line);
    }
    for (let i = 0; i < 7; i++) { // init overflow slots
      let slot = {
        playable: false,
        tile: 0
      }
      this.overflow.push(slot);
    }
  },
  computed: {
    gameInfo: function() {
      if (this.myTurn) {
        return "It's Your Turn!";
      } else {
        return "Waiting for " + this.takingTurn + "...";
      }
    }
  },
  methods: {
    initializeMultiplayerTestData() { // for testing purposes
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 5; j++) { // init line slots
          let line = [];
          for (let k = 0; k < j + 1; k++) {
            let slot = {
              tile: 0
            }
            line.push(slot);
          }
          this.otherPlayers[i].lines.push(line);
        }
        for (let j = 0; j < 7; j++) { // init overflow slots
          let slot = {
            tile: 0
          }
          this.otherPlayers[i].overflow.push(slot);
        }
      }
      // fill random lines of enemy players
      for (let i = 0; i < 3; i++) {
        this.otherPlayers[0].lines[3][i].tile = {
          color: 2
        }
      }
      for (let i = 0; i < 2; i++) {
        this.otherPlayers[1].lines[2][i].tile = {
          color: 5
        }
      }
      for (let i = 0; i < 2; i++) {
        this.otherPlayers[2].lines[4][i].tile = {
          color: 1
        }
      }
      this.otherPlayers[1].lines[0][0].tile = {
        color: 3
      }
      this.otherPlayers[0].overflow[0].tile = {
        color: 4
      }
    },
    audioPlayer(audio) { // pass this.audio.'sound' to play game sounds
      if (this.audioEnabled) {
        audio.play();
      }
    },
    tileScored(index) { // css for scored tiles
      return {
        'tile-bg': this.scoredTiles[index] === 0,
        'solid-border': this.scoredTiles[index] === 1,
      }
    },
    enemyTileScored(playerIndex, index) {
      return {
        'tile-bg': this.otherPlayers[playerIndex].scoredTiles[index] === 0,
        'solid-border': this.otherPlayers[playerIndex].scoredTiles[index] === 1,
      }
    },
    paintSlot(slot) { // css for line and overflow slots
      return {
        'empty-border': slot.tile === 0,
        'solid-border': slot.tile != 0,
        'playable': slot.playable,
      }
    },
    paintEnemySlot(slot) { // css for other players' line and overflow slots
      return {
        'empty-border': slot.tile === 0,
        'solid-border': slot.tile != 0,
      }
    },
    paintBorder(tile) { // css for factory and floor tiles
      return {
        'empty-border': tile === 0,
        'solid-border': tile != 0,
        'highlighted-border': tile.selected,
      }
    },
    isTakingTurn(playerName) { // css for highlighting player taking their turn
      return {
        'taking-turn': this.takingTurn === playerName,
        'waiting': this.takingTurn != playerName,
      }
    },
    selectFactoryTile(tile, factoryIndex) {
      if (!this.myTurn) {
        return;
      }
      let wasAlreadySelected = tile.selected;
      this.clearPreviousSelection();
      this.clearHighlights();
      if (wasAlreadySelected) { // just clear selection
        return;
      }
      // select all tiles of selected color in selected factory
      this.factorySelection = factoryIndex;
      for (let i = 0; i < 4; ++i) {
        let factoryTile = this.factories[factoryIndex][i];
        if (factoryTile.color === tile.color) {
          factoryTile.selected = true;
          this.selection.push(factoryTile);
        }
      }
      this.highlightAvailableSpaces(tile.color);
    },
    selectFloorTile(tile) {
      if (!this.myTurn) {
        return;
      }
      let wasAlreadySelected = tile.selected;
      this.clearPreviousSelection();
      this.clearHighlights();
      if (wasAlreadySelected) { // just clear selection
        return;
      }
      // select all tiles of selected color in floor
      for (let i = 0; i < this.floor.length; ++i) {
        let floorTile = this.floor[i];
        if (floorTile.color === tile.color) {
          floorTile.selected = true;
          this.selection.push(floorTile);
        }
      }
      // include first player tile in selection
      if ((tile.color != 0) && (this.floor[0].color === 0)) {
        this.floor[0].selected = true;
        this.selection.push(this.floor[0]);
      }
      this.highlightAvailableSpaces(tile.color);
    },
    clearPreviousSelection() { // clear all previously selected tiles
      for (let i = 0; i < this.selection.length; ++i) {
        this.selection[i].selected = false;
      }
      this.selection = [];
      this.factorySelection = -1;
    },
    clearHighlights() { // clear previously highlighted rows
      for (let i = 0; i < this.lines.length; ++i) { // clear highlighted lines
        for (let j = 0; j < i + 1; ++j) {
          this.lines[i][j].playable = false;
        }
      }
      for (let i = 0; i < 7; ++i) { // clear overflow
        this.overflow[i].playable = false;
      }
    },
    highlightAvailableSpaces(color) { // highlight playable slots based on selection
      this.highlightOverflow();
      if (color === 0) { // is only the 1st player tile selected?
        return;
      }
      for (let i = 0; i < this.lines.length; ++i) {
        let line = this.lines[i];
        if (line[0].tile === 0) { // open line
          if (this.lineNeedsColor(i, color)) {
            // there is an empty line that hasn't scored the selected color
            this.highlightLine(i);
          }
        } else if ((line[0].tile.color === color) && (line[i].tile === 0)) {
          // there is space open in a line with the same color
          this.highlightLine(i);
        }
      }
    },
    lineNeedsColor(lineIndex, color) { // check if line has already scored the selected color
      let matIndex = (lineIndex * 5);
      for (let i = matIndex; i < matIndex + 5; ++i) {
        if (this.tileMatBG[i] === color) {
          return (this.scoredTiles[i] === 0);
        }
      }
    },
    highlightLine(lineIndex) { // set open slots in line as playable
      for (let i = 0; i < lineIndex + 1; ++i) {
        let slot = this.lines[lineIndex][i];
        if (slot.tile === 0) { // if no tile in slot
          slot.playable = true;
        }
      }
    },
    highlightOverflow() { // set open slots in overflow as playable
      for (let i = 0; i < 7; ++i) {
        let slot = this.overflow[i];
        if (slot.tile === 0) {
          slot.playable = true;
        }
      }
    },
    playSelectedTiles(lineIndex, slot) {
      if (!slot.playable) { // can only play on playable tiles
        return;
      }
      // place first player tile in floor, if it was selected
      if (this.selection[this.selection.length - 1].color === 0) {
        this.sendToOverflow(this.selection.pop());
      }
      // place as many as will fit into selected line
      for (let i = 0; i < lineIndex + 1; ++i) {
        let slot = this.lines[lineIndex][i];
        if ((slot.tile === 0) && (this.selection.length > 0)) {
          slot.tile = this.selection.pop();
        }
      }
      // send the rest to overflow
      while (this.selection.length > 0) {
        this.sendToOverflow(this.selection.pop());
      }
      // check if selected tiles were from factory or floor
      if (this.factorySelection === -1) {
        this.removeSelectedFromFloor();
      } else {
        this.removeSelectedFromFactory();
      }
      this.clearHighlights();
      // TODO: take turn by calling API
      // *********************************
      // TODO: change this logic
      this.myTurn = false;
      this.takingTurn = "Player 2";
    },
    sendToOverflow(tile) {
      // if the overflow is already full, add tile to bag
      if (this.overflow[6].tile != 0) {
        // TODO: send tile to bag
        console.log("sent " + tile.color + " to bag");
        // *******************************
      }
      // otherwise, place tile in overflow
      for (let i = 0; i < 7; ++i) {
        if (this.overflow[i].tile === 0) {
          this.overflow[i].tile = tile;
          return;
        }
      }
    },
    removeSelectedFromFloor() {
      // clear all selected tiles from the floor
      let isSelected = function(tile) {
        return !tile.selected
      }
      this.floor = this.floor.filter(isSelected);
    },
    removeSelectedFromFactory() {
      // send all unused tiles to the floor
      for (let i = 0; i < 4; ++i) {
        let tile = this.factories[this.factorySelection][i];
        if (!tile.selected) {
          this.floor.push(tile);
        }
      }
      // sort the floor
      this.floor.sort(function(a, b) {
        return a.color - b.color
      });
      // clear the factory
      this.factories[this.factorySelection] = [];
      this.factorySelection = -1;
    },
    async newGame() {
      try {
        let response = await axios.get('/health');
        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    }
    /*
    async takeTurn() {
      try {
        await axios.post('/api/', {

        });
      } catch (error) {
        console.log(error);
      }
    },
    */
  }
}
</script>


<style scoped>
.game {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  padding: 20px 0;

  font-family: 'Open Sans', sans-serif;
  background-color: #04131f;
  color: #F7DBA7;
}

.game-info {
  text-align: center;
  font-size: 1.4em;
  color: #e9d1ad;
  border-radius: 50px;
  background-color: #2b3a4a;

  padding: 6px 0;
  margin-bottom: 20px;
  width: 600px;
}

.main-view {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
}

.arrows {
  display: grid;
  grid-template: auto / 1fr;
  grid-column-gap: 2px;
  grid-row-gap: 2px;
  align-items: center;

  text-align: center;
  width: 50px;
  padding-left: 4px;

  font-size: 3em;
  color: #3e3e3e;
}

.arrow-xs {
  font-size: 1.8em;
  width: 30px;
}

.enemy-mats {
  display: flex;
}

.enemy-mat {
  margin: 0 10px;
}

.player-mat {
  background-color: #dbdbdb;
  border-radius: 20px;
}

.taking-turn {
  opacity: 100%;
  transition: 200ms;
}

.waiting {
  opacity: 60%;
  transition: 200ms;
}

.player-tiles {
  display: flex;
  padding: 20px;
  border-radius: 30px;
}

.enemy-tiles {
  padding: 10px;
  padding-bottom: 10px;
}

.line-grid {
  display: grid;
  grid-template: auto / 1fr;
  grid-column-gap: 2px;
  grid-row-gap: 2px;
  direction: rtl;
}

.tile-grid {
  display: grid;
  grid-template: auto / 1fr 1fr 1fr 1fr 1fr;
  grid-column-gap: 2px;
  grid-row-gap: 2px;
}

.overflow-grid {
  display: grid;
  grid-template: auto / 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  grid-column-gap: 2px;
  grid-row-gap: 2px;
}

.floor-factories {
  margin-left: 20px;
}

.floor {
  background-color: #26384c;
  padding: 11px;
  border: 3px solid #3e5d7a;
  border-radius: 20px;
  min-height: 172px;
  min-width: 600px;

  display: grid;
  grid-template: 1fr 1fr 1fr / 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  grid-column-gap: 2px;
  grid-row-gap: 2px;
}

.factories {
  display: flex;
  width: 600px;
  padding: 17px 10px;
  margin-top: 11px;

  border: 3px solid #3e5d7a;
  border-radius: 20px;
  overflow-x: auto;
}

.factories::-webkit-scrollbar {
  height: 6px;
  width: 6px;
  border-radius: 10px;
}

.factories::-webkit-scrollbar-thumb {
  background: #26384c;
  -webkit-border-radius: 10px;
  -webkit-padding: 10px 10px;
}

.factories::-webkit-scrollbar-track {
  margin-left: 15px;
  margin-right: 15px;
}

.factory {
  display: grid;
  grid-template: auto / 1fr 1fr;
  grid-column-gap: 2px;
  grid-row-gap: 2px;

  min-width: 114px;
  min-height: 114px;

  background-color: #26384c;
  padding: 26px;
  margin: 0 10px;
  border: 3px solid #3e5d7a;
  border-radius: 100px;
}

.overflow {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 20px;
}

.overflow-xs {
  padding-bottom: 10px;
}

.overflow-label {
  color: black;
  font-weight: bold;
  text-align: center;
  background-color: white;
  border-top-right-radius: 50px;
  border-top-left-radius: 50px;
  border: 3px solid #a9a9a9;
  border-bottom: none;
  width: 30px;
  transform: translateY(3px);
}

.label-xs {
  border-width: 2px;
  width: 25px;
  padding-bottom: 4px;
  font-size: .8em;
  transform: translateY(5px);
}

.overflow-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.name-score {
  color: black;
  text-align: center;
  font-weight: bold;
  font-size: 2em;
  margin-left: 50px;
}

.name-score-xs {
  font-size: 1.1em;
  margin-left: 20px;
}

.tile {
  width: 50px;
  height: 50px;
  background-color: white;
  transition: 200ms;
}

.tile img {
  width: 50px;
  height: 50px;
  border-radius: 6px;
  opacity: 50%;
}

.tile-xs,
.tile-xs img {
  width: 25px;
  height: 25px;
  border-radius: 4px;
}

.playable {
  background-color: #9affc5;
}

.tile-bg {
  border: 3px solid #dbdbdb;
  border-radius: 10px;
}

.solid-border {
  border-style: outset;
  border-radius: 10px;
  border-color: #919191;
  z-index: 0;
}

.empty-border {
  border: 3px solid #a9a9a9;
  border-radius: 10px;
}

.highlighted-border {
  border: 3px solid #69eda1;
}

.solid-border img {
  opacity: 100%;
}

.tile-xs {
  /* shrink border size for small tiles */
  border-radius: 6px;
  border-width: 2px;
}

@media only screen and (max-width: 500px) {}
</style>
