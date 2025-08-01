import Link from 'next/link'
import Navbar from '../../components/Navbar'
import styles from '../../styles/services.module.css'

export default function Services() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Our Services</h1>
        <ul className={styles.serviceList}>
          <li className={styles.serviceItem}><Link href="/services/seo">SEO</Link></li>
          <li className={styles.serviceItem}><Link href="/services/consulting">Consulting</Link></li>
          <li className={styles.serviceItem}><Link href="/services/web-developmen">Web-development</Link></li>
        </ul>
      </div>
    </>
  )
}
