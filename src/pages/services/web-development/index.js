import Navbar from '../../../components/Navbar'
import styles from '../../../styles/services.module.css'

export default function WebDevelopment() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Web Development</h1>
        <ul className={styles.serviceList}>
          <li className={styles.serviceItem}>MERN Stack</li>
          <li className={styles.serviceItem}>MEAN Stack</li>
          <li className={styles.serviceItem}>.NET Stack</li>
        </ul>
      </div>
    </>
  )
}
