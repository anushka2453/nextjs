import Navbar from '../../../components/Navbar'
import styles from '../../../styles/services.module.css'

export default function SEO() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>SEO Services</h1>
        <p className={styles.serviceItem}>
          We help improve your website visibility on search engines.
        </p>
      </div>
    </>
  )
}
