export const useDarkMode = () => {
  const isDark = useState('isDarkMode', () => false)

  const toggleDark = () => {
    const vuetify = useNuxtApp().$vuetify // <-- now typed!
    isDark.value = !isDark.value
    vuetify.theme.global.name.value = isDark.value ? 'dark' : 'light'
  }

  onMounted(() => {
    const vuetify = useNuxtApp().$vuetify
    vuetify.theme.global.name.value = isDark.value ? 'dark' : 'light'
  })

  return {
    isDark,
    toggleDark,
  }
}