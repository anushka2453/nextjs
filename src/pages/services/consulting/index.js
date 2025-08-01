import Navbar from '../../../components/Navbar' 
import styles from '../../../styles/services.module.css' 

export default function Consulting() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Consulting Services</h1>
        <p className={styles.serviceItem}>
          We provide expert consulting services to help grow your business.
        </p>
      </div>
    </>
  )
}
