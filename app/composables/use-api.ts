export const useApi = createUseFetch((options) => ({
  ...options,
  $fetch: useNuxtApp().$api,
}));
