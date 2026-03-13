<template>
  <!-- fondo estrellas -->
  <div class="fixed inset-0 bg-black overflow-hidden pointer-events-none -z-10">
    <div class="stars"></div>
    <div class="stars2"></div>
    <div class="stars3"></div>
  </div>
  <router-view />
</template>

<style scoped>
/* estrellas */
.stars, .stars2, .stars3 { position:absolute; top:0; left:0; width:100%; height:100%; background:transparent; }
.stars {
  background-image:radial-gradient(2px 2px at 20px 30px,#fff,transparent),
    radial-gradient(2px 2px at 40px 70px,#fff,transparent),
    radial-gradient(2px 2px at 80px 120px,#fff,transparent),
    radial-gradient(2px 2px at 160px 50px,#fff,transparent);
  background-size:600px 600px; animation:starsAnim 200s linear infinite; opacity:0.5;
}
.stars2 {
  background-image:radial-gradient(1px 1px at 100px 150px,#fff,transparent),
    radial-gradient(1px 1px at 200px 250px,#fff,transparent);
  background-size:500px 500px; animation:starsAnim 150s linear infinite; opacity:0.3;
}
.stars3 {
  background-image:radial-gradient(3px 3px at 50px 100px,#ccc,transparent),
    radial-gradient(3px 3px at 150px 200px,#ccc,transparent);
  background-size:400px 400px; animation:starsAnim 250s linear infinite; opacity:0.2;
}
@keyframes starsAnim { from{ transform:translateY(0); } to{ transform:translateY(-600px); } }
</style>