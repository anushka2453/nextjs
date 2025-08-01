import Navbar from '../components/Navbar'
import styles from '../styles/home.module.css'

export default function Home() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Welcome to Anushka's Site</h1>
        <p className={styles.subtitle}>This is a responsive Next.js app with theme toggle.</p>
      </div>
    </>
  )
}
