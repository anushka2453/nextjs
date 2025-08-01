import Navbar from '../components/Navbar'
import styles from '../styles/about.module.css'

export default function About() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.title}>About Us</h1>
        <p className={styles.text}>
          I'm building a responsive Next.js app with routing and theme toggle.
        </p>
      </div>
    </>
  )
}
