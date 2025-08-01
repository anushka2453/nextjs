import Link from 'next/link'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import styles from '../styles/navbar.module.css'

export default function Navbar() {
  const { toggleTheme, theme } = useContext(ThemeContext)

  return (
    <nav className={`${styles.navbar} ${theme === 'pink' ? styles.pink : styles.purple}`}>
      <div className={styles.logo}>
        <Link href="/">MyApp</Link>
      </div>
      <ul className={styles.navLinks}>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/services">Services</Link></li>
      </ul>
      <button className={styles.themeBtn} onClick={toggleTheme}>
        {theme === 'pink' ? 'Switch to Purple' : 'Switch to Pink'}
      </button>
    </nav>
  )
}
