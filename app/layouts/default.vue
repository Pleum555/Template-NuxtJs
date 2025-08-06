<template>
  <v-app>
    <!-- Top App Bar -->
    <v-app-bar 
      app
      height="80"
      elevation="0"
      class="app-bar-main"
      fixed
      elevate-on-scroll
    >
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-card variant="text" class="mx-5 px-5">
        <div>
          <span class="menu-title-bar">Nuxt</span>
        </div>
      </v-card>
      <v-spacer></v-spacer>
      <v-card class="mx-5 px-5">
        <div>
          <v-btn icon @click="toggleDark" :title="`Toggle ${isDark ? 'Light' : 'Dark'} Mode`">
            <v-icon>{{ isDark ? 'mdi-weather-night' : 'mdi-white-balance-sunny' }}</v-icon>
          </v-btn>
        </div>
      </v-card>
    </v-app-bar>
    <!-- Navigation Drawer -->
    <v-navigation-drawer app v-model="drawer" permanent>
      <v-list>
        <v-list-item title="Home" to="/" />
        <v-list-item title="About" to="/user" />
      </v-list>
    </v-navigation-drawer>
    <!-- Main content -->
    <v-main>
      <v-container>
        <NuxtPage />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
const drawer = ref(true) // toggle drawer open/close
const { isDark, toggleDark } = useDarkMode()
</script>

<style>
html.dark {
  background: #222;
  color: #fff;
}

.app-bar-main {
  border-bottom-width: 1px !important;
  border-bottom-color: #D8D8D8 !important;
  position: fixed !important;
}
.menu-title-bar {
  user-select: none;
  font-size: 20pt;
  font-weight: 500;
  color: #3F51B5;
}

.v-container {
  width: 100%;
  padding: 16px;
  margin-right: 0px;
  margin-left: 0px;
}
</style>
