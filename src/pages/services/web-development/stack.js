import Navbar from '../../../components/Navbar'
import styles from '../../../styles/services.module.css'

export default function Stack() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Web Development Stack</h1>
        <p className={styles.serviceItem}>
          We use modern stacks like MERN, MEAN, and .NET to build scalable web apps.
        </p>
      </div>
    </>
  )
}
