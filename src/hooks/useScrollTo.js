import { useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export const useScrollTo = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const scrollTo = useCallback(
    (sectionId) => {
      // Se não está na home, navega primeiro e depois faz scroll
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: sectionId } })
      } else {
        const el = document.getElementById(sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
    },
    [navigate, location.pathname]
  )

  return { scrollTo }
}
