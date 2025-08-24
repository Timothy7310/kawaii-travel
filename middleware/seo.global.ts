export default defineNuxtRouteMiddleware(async (to) => {
  const nuxtApp = useNuxtApp();
  // при первом обращении делаем запрос только на сервере
  if (
    import.meta.client &&
    nuxtApp.isHydrating &&
    nuxtApp.payload.serverRendered
  ) {
    return;
  }

  if (to.name) {
    const { data: meta } = await useFetch("/api/seo/", {
      params: { url: to.path },
    });
    // pageStore.fetchData(to);
    useHead(meta.value);
  }
});
