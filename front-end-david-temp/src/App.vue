<template>
<div id="app">

  <div class="header">
    <router-link :to="{ name: 'home'}">
      <div class="title">
          <div>Tile Factory</div>
      </div>
    </router-link>

    <!--
    <div class="links">
      <router-link class="link" style="text-decoration: none;" to="/">
        <i class="fas fa-door"></i>
        <div class="link-label">Lobby</div>
      </router-link>
    </div>
  -->

  </div>

  <div class="content">
    <router-view />
  </div>

  <div class="footer">
  </div>

</div>
</template>

<style>
body {
  padding: 0px;
  margin: 0px;
  background-color: #2b3a4a;
}

.header {
  display: flex;
  justify-content: center;
  align-items: center;

  padding: 0 50px;

  background-color: #2b3a4a;
  color: white;
}

.title {
  font-size: 6em;
  font-family: 'Monofett', cursive;
  margin: 20px 0;
  color: white;
  text-decoration: underline #2b3a4a;
}

.link {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 15px;

  color: #F7DBA7;
  transition: 300ms;
}

.link:hover,
.footer i:hover {
  color: #C57B57;
  transition: 300ms;
}

.link i {
  margin-bottom: 5px;
  font-size: 2.8em;
}

.link-label {
  font-family: 'Open Sans', sans-serif;
  font-size: 1.2em;
  font-weight: 700;
}

.links {
  display: flex;
  margin-left: auto;
}

.footer {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
  font-size: 6em;
  background-color: #2b3a4a;
}

.footer i {
  color: #F7DBA7;
  transition: 300ms;
}

@media only screen and (max-width: 500px) {}
</style>
