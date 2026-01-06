<template>
<div class="lobby">
  <div class="body">
    <table>
      <tr>
        <p>Username: <input v-model="username"  maxlength="8"  hint=this.username></p>
      </tr>
      <tr>
        <p>Join Code: <input v-model="join_code"  maxlength="4" hint=this.join_code></p>
      </tr>
      <tr>
        <router-link :to="{ name: 'lobby', params: {username: this.username, join_code: this.join_code}}">
          <div class="clickable" @click="joinGame()">
            <div>Go To Lobby</div>
          </div>
          <!-- <button>Go To Lobby</button> -->
        </router-link>
      </tr>
    </table>
  </div>

</div>
</template>


<script>
import axios from 'axios';

export default {
  name: 'join_game',
  data() {
    return {
        username: '',
        join_code: '',
        host: 'false'
    }
  },
  methods: {
    joinGame() {
        axios.post('/join_game', {
            player_name: this.username,
            game_id: this.join_code
        })
        .then(function (response) {
            console.log(response);
        })
        .catch(function (error) {
            console.log(error);
        });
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
