import { useEffect } from 'react'
import PWABadge from '../../components/PWABadge/index.jsx'

export default function App() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "/home";
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <h1>Carregando..</h1>
      <PWABadge />
    </>
  )
}