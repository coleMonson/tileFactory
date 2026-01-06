<template>
<div class="lobby">
  <div class="body">
    <table>
      <tr>
        <router-link :to="{ name: 'new_game', params: {test: 'test0'}}">
          <div class="clickable">
            <div>New Game</div>
          </div>
          <!-- <button class="new game">New Game</button> -->
        </router-link>
      </tr>
      <tr>
        <router-link :to="{ name: 'join_game', params: {test: 'test1'}}">
          <div class="clickable">
            <div>Join Game</div>
          </div>
          <!-- <button class="join game">Join Game</button> -->
        </router-link>
      </tr>
    </table>
  </div>
</div>
</template>


<script>
//import axios from 'axios';

export default {
  name: 'Home',
  data() {
    return {
    }
  }/*,
  
  created() {
    this.getRooms();
  },
  methods: {

  }
  */
}
</script>


<style scoped>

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
