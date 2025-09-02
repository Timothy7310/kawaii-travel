<template>
  <div>
    <ol-map
      ref="map"
      :loadTilesWhileAnimating="true"
      style="height: 100%"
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

      <template v-for="(point, index) in tourRoute" :key="`marker-${index}`">
        <ol-overlay
          :position="fromLonLat(point.coordinates)"
          :positioning="'center-center'"
          :stop-event="false"
        >
          <BaseMarker
            :route-title="routeTitle"
            :audio="point.audio"
            :order-number="point.orderNumber"
            :title="point.title"
            :text="point.text"
            :images="point.images"
          />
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
import { fromLonLat } from "ol/proj";

const props = defineProps<{ tourRoute: any[]; routeTitle?: string }>();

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

const toast = useToast();
onMounted(() => {
  if (navigator.geolocation) {
    geoId.value = navigator.geolocation.watchPosition(
      updateUserLocation,
      (error) => {
        toast.add({
          title: `Ошибка геолокации: ${error.message}`,
          color: "error",
        });
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  }
});

onUnmounted(() => geoId.value && navigator.geolocation.clearWatch(geoId.value));
</script>
