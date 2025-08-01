import Navbar from '../components/Navbar'
import styles from '../styles/contact.module.css'

export default function Contact() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Contact Us</h1>
        <p className={styles.info}>Email: anushkasrivastava26405@gmail.com</p>
        <p className={styles.info}>Phone: +91-9876543210</p>
      </div>
    </>
  )
}
