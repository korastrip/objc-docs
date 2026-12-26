export function useSidebar() {
  const closed = useState('sidebar-closed', () => false)

  onMounted(() => {
    closed.value = document.documentElement.classList.contains('sidebar-closed')
  })

  function toggle() {
    closed.value = !closed.value
    document.documentElement.classList.toggle('sidebar-closed', closed.value)
    try {
      localStorage.setItem('sidebar', closed.value ? 'closed' : 'open')
    } catch {}
  }

  return { closed, toggle }
}
