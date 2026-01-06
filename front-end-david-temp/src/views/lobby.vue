<template>
<div class="lobby">
  <div class="body">
    <table>
      <tr>
        <h2>Welcome "{{this.$route.params.username}}"</h2>
      </tr>
      <tr>
        <h2>Your code is: "{{this.$route.params.join_code}}"</h2>
      </tr>
      <tr>
        <ul id="lobby">
            <li v-for="player in players" :key="player.name">
            {{player.name}}
            </li>
        </ul>
      </tr>
      <tr>
        <div class="clickable" @click="startGame()">
            <div>Start Game</div>
          </div>
        <router-link :to="{ name: 'game', params: {username: this.username, join_code: this.join_code}}">
          <div class="clickable" id="click_me">
            <div></div>
          </div>
          <!-- <button>Start Game</button> -->
        </router-link>
      </tr>
    </table>
  </div>
</div>
</template>


<script>
import axios from 'axios';

export default {
  name: 'lobby',
  data() {
    return {
        username: this.$route.params.username,
        join_code: this.$route.params.join_code,
        timeout_ID: 'a',
        players: [
        ]
    }
  },
  created() {
    this.autoRefresh();
    this.isHost();
  },
  beforeDestroy() {
    this.stopRefresh();
  },
  methods: {
    getLobby() {
        axios.post('/check_game', {
            game_id: this.join_code
        })
        .then((response) =>{
            console.log(response.data);
            //response.data was missing a closing bracket
            //var parsed = JSON.parse(response.data);
            var parsed = response.data;
            console.log(parsed.game_state.players[0].name);
            console.log(parsed.game_state.gameStarted);
            if(parsed.game_state.gameStarted == true) {
              document.getElementById("click_me").click();
            }
            this.players = parsed.game_state.players;
        })
        .catch(function (error) {
            console.log(error);
        });
        this.timeout_ID = setTimeout(this.getLobby, 5000);
    },
    startGame() {
      axios.post('/start_game', {
            game_id: this.join_code
        })
        .then((response) =>{
            console.log(response.data);
        })
        .catch(function (error) {
            console.log(error);
        });
    },
    autoRefresh() {
      this.getLobby();
    },
    stopRefresh() {
      clearTimeout(this.timeout_ID);
    },
    isHost() {

    }
  }
}
</script>


<style scoped>

ul {
  background-color: #2b3a4a;
  border-radius: 25px;
  border: 2px solid #3e5d7a;
}
li {
  font-size: 25px;
}

.body {
  display: flex;
  justify-content: center;
  align-items: center;

  padding: 0 50px;

  background-color: #04131f;
  color: white;
  
  border-radius: 25px;
}
.clickable {
  font-size: 6em;
  font-family: 'Monofett', cursive;
  margin-left: auto;
  margin-right: auto;
  color: white;
  text-decoration: underline #04131f;
}

@media only screen and (max-width: 500px) {}
</style>