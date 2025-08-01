import { ThemeProvider } from '../context/ThemeContext'
import '../styles/globals.css'
import '../styles/theme.css'
import '../styles/navbar.module.css'

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Component {...pageProps} />
    </ThemeProvider>
  )
}

export default MyApp
