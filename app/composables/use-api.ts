export const useApi = createUseFetch((options) => ({
  $fetch: useNuxtApp().$api,
  ...options,
}));
