<template>
  <div class="noface">
    <div class="body"></div>
    <div class="face">
      <div class="face-cheeks"></div>
      <div class="face-paint"></div>
      <div class="eyes">
        <div class="eye-bags"></div>
      </div>
      <div class="mouth"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
// name: 'SharedNoFace'
defineProps<{ isAnimate: boolean }>();
</script>

<style scoped>
.noface {
  position: relative;
  height: 53px;
  width: 20px;
}

.noface .body {
  position: absolute;
  height: 40px;
  width: 20px;
  background: black;
  background: linear-gradient(black 60%, transparent 100%);
  top: 14px;
}

.noface .body::after {
  position: absolute;
  content: "";
  border-radius: 45%;
  top: -14px;
  background: black;
  width: 100%;
  height: 30px;
  left: 50%;
  transform: translateX(-50%);
}

.noface .face {
  position: absolute;
  width: 16px;
  height: 20px;
  background: #ffe0dd;
  border-radius: 50%;
  top: 2px;
  left: 2px;
}

.noface .face::before {
  position: absolute;
  content: "";
  width: 7.5px;
  height: 3px;
  background: #ffe0dd;
  border-radius: 50%;
  top: 19.7px;
  left: 4.5px;
}

.noface .face-cheeks {
  position: absolute;
  width: 12.5px;
  height: 4px;
  background: #ffe0dd;
  border-radius: 50%;
  top: 15px;
  left: -2.5px;
  transform: rotate(62deg);
}

.noface .face-cheeks::after {
  position: absolute;
  content: "";
  width: 12.5px;
  height: 4px;
  background: #ffe0dd;
  border-radius: 50%;
  top: -8px;
  left: 4px;
  -webkit-transform: rotate(50deg);
  transform: rotate(50deg);
}

.noface .face-paint {
  position: absolute;
  width: 12px;
  height: 18px;
  background: #998191;
  border-radius: 50%;
  left: 2px;
  top: 0.5px;
  overflow: hidden;
}

.noface .face-paint::before {
  position: absolute;
  content: "";
  width: 100%;
  height: 6px;
  top: 5.5px;
  left: 0px;
  background: #ffe0dd;
}

.noface .face-paint::after {
  position: absolute;
  content: "";
  width: 6px;
  height: 30px;
  left: 3px;
  background: #ffe0dd;
}

.noface .eyes {
  position: absolute;
  width: 4px;
  height: 2.5px;
  background: black;
  border-radius: 40%;
  top: 7.3px;
  left: 1px;
  box-shadow: 10px 0 0 0 black;
}

.noface .eye-bags {
  position: absolute;
  width: 3px;
  height: 0.5px;
  background: #60545c;
  border-radius: 20% 20% 50% 50%;
  top: 3px;
  left: 0.5px;
  box-shadow: 10px 0 0 0 #60545c;
}

.noface .mouth {
  position: absolute;
  width: 5px;
  height: 1.5px;
  background: black;
  border-radius: 30% 30% 50% 50%;
  top: 18px;
  left: 5.5px;
}

.noface .mouth::after {
  position: absolute;
  content: "";
  width: 3px;
  height: 0.5px;
  background: #998191;
  border-radius: 20% 20% 50% 50%;
  top: 2.5px;
  left: 1px;
}
</style>
