<template>
<div class="lobby">
  <div class="body">
    <table>
      <tr>
        <p>Username: <input v-model="username" maxlength="8" hint=this.username></p>
      </tr>
      <tr>
        <router-link :to="{ name: 'lobby', params: {username: this.username, join_code: this.join_code, host: this.host}}">
          <div class="clickable" @click="newGame()">
            <div>Go To Lobby</div>
          </div>
          <!--<button>Go To Lobby</button>-->
        </router-link>
      </tr>
    </table>
  </div>


</div>
</template>


<script>
import axios from 'axios';

export default {
  name: 'new_game',
  data() {
    return {
        username: 'player1',
        join_code: 'C0D3',
        host: 'true'
    }
  },
  created() {
    this.generateCode();
  },
  methods: {
    newGame() {
        axios.post('/new_game', {
            player_name: this.username,
            game_id: this.join_code
        })
        .then(function (response) {
            console.log(response);
        })
        .catch(function (error) {
            console.log(error);
        });
    },
    generateCode() {
      this.join_code = Math.random().toString(16).slice(2, 6);
      console.log(this.join_code);
    }
  }
  
}
</script>


<style scoped>
input {
  border-radius: 25px;
  border: 2px solid #3e5d7a;
  font-size: 25px;
}

p {
  font-size: 25px;
}
.body {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 25px;

  padding: 0 50px;

  background-color: #04131f;
  color: white;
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