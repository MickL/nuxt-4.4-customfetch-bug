export default defineNuxtPlugin((nuxtApp) => {
    const api = $fetch.create({
        baseURL: 'https://api.nuxt.com',
    })

    return {
        provide: {
            api,
        },
    }
})