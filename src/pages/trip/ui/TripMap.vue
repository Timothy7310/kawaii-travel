<template>
  <div>
    <ol-map
      ref="map"
      :loadTilesWhileAnimating="true"
      class="h-full"
      @movestart="isUserInteracting = true"
    >
      <ol-view
        ref="mapView"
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
          <TripPointMarker
            :route-title="routeTitle"
            :audio="point.audio"
            :order-number="point.orderNumber"
            :title="point.title"
            :text="point.text"
            :sources="point.sources"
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
        <NoFaceMarker is-animate />
      </ol-overlay>
    </ol-map>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { fromLonLat } from "ol/proj";
import { boundingExtent, containsCoordinate } from "ol/extent";
import type View from "ol/View";
import type { TripPoint } from "@/entities/trip";
import { NoFaceMarker } from "@/shared/ui";
import TripPointMarker from "./TripPointMarker.vue";

const props = defineProps<{ tourRoute: TripPoint[]; routeTitle?: string }>();

const mapView = ref<{ fit: View["fit"] } | null>(null);
const routeExtent = computed(() =>
  boundingExtent(props.tourRoute.map((point) => fromLonLat(point.coordinates)))
);

const view = ref({
  center: fromLonLat(props.tourRoute[0].coordinates),
  zoom: 15,
  projection: "EPSG:3857",
  _initialCenterSet: false,
});

const geoId = ref<null | number>(null);
const userLocation = ref<null | number[]>(null);
const isUserInteracting = ref(false);

const updateUserLocation: PositionCallback = (position) => {
  const coords = fromLonLat([
    position.coords.longitude,
    position.coords.latitude,
  ]);
  userLocation.value = coords;

  if (!isUserInteracting.value && containsCoordinate(routeExtent.value, coords)) {
    if (!view.value._initialCenterSet) {
      view.value.center = coords;
      view.value._initialCenterSet = true;
    }
  }
};

const toast = useToast();
onMounted(async () => {
  await nextTick();
  mapView.value?.fit(routeExtent.value, {
    padding: [40, 40, 40, 40],
    maxZoom: 17,
  });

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
