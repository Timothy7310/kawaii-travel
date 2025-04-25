<template>
  <div>
    <ol-map
      ref="map"
      :loadTilesWhileAnimating="true"
      style="height: 80vh"
      @movestart="isUserInteracting = true"
    >
      <ol-view
        ref="view"
        :center="view.center"
        :zoom="view.zoom"
        :projection="view.projection"
      />

      <ol-tile-layer>
        <ol-source-osm />
      </ol-tile-layer>

      <template
        v-for="{ coordinates, audio, orderNumber, title } in tourRoute"
        :key="`marker-${index}`"
      >
        <ol-overlay
          :position="fromLonLat(coordinates)"
          :positioning="'center-center'"
          :stop-event="false"
        >
          <Drawer>
            <DrawerTrigger as-child>
              <SharedTotoroMarker is-animate :order-number="orderNumber" />
            </DrawerTrigger>
            <DrawerContent>
              <div class="mx-auto w-full max-w-sm">
                <DrawerHeader>
                  <DrawerTitle v-if="title">
                    {{ orderNumber ? `${orderNumber}.` : "" }} {{ title }}
                  </DrawerTitle>
                </DrawerHeader>
                <div class="px-4">
                  <audio v-if="audio" class="w-full" controls :src="audio">
                    Ваш браузер не поддерживает встроенное аудио. Попробуйте
                    скачать его
                    <a :href="audio" download>по ссылке</a>.
                  </audio>
                </div>
                <DrawerFooter>
                  <DrawerClose as-child>
                    <Button variant="outline">Закрыть</Button>
                  </DrawerClose>
                </DrawerFooter>
              </div>
            </DrawerContent>
          </Drawer>
        </ol-overlay>
      </template>

      <ol-overlay
        v-if="userLocation"
        :position="userLocation"
        positioning="center-center"
        :stop-event="false"
      >
        <SharedNoFaceMarker is-animate />
      </ol-overlay>
    </ol-map>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { fromLonLat } from "ol/proj";
import SharedTotoroMarker from "@/components/shared/SharedTotoroMarker.vue";
import SharedNoFaceMarker from "@/components/shared/SharedNoFaceMarker.vue";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const props = defineProps<{ tourRoute: any[] }>();

const view = ref({
  center: props.tourRoute[0].coordinates, // Стартовая позиция
  zoom: 10,
  projection: "EPSG:3857",
  _initialCenterSet: false,
});

// Запрос геолокации юзера
const geoId = ref<null | number>(null);
const userLocation = ref<null | number[]>(null);
const isUserInteracting = ref(false);

const updateUserLocation: PositionCallback = (position) => {
  const coords = fromLonLat([
    position.coords.longitude,
    position.coords.latitude,
  ]);
  userLocation.value = coords;

  // Автоцентрирование только при первом получении и если пользователь не взаимодействует
  if (!isUserInteracting.value) {
    if (!view.value._initialCenterSet) {
      view.value.center = coords;
      view.value._initialCenterSet = true;
    }
  }
};

onMounted(() => {
  if (navigator.geolocation) {
    geoId.value = navigator.geolocation.watchPosition(
      updateUserLocation,
      (error) => console.error("Ошибка геолокации:", error),
      { enableHighAccuracy: true, timeout: 5000 }
    );
  }
});

onUnmounted(() => geoId.value && navigator.geolocation.clearWatch(geoId.value));
</script>
