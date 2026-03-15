import styles from './header.module.css'
import Socials from '../Socials'
import Contact from '../Contact'

const Header = () => {
    return (
        <header className={styles.header}>
            <Socials />
            <h1 className={styles.headerTitle}> News For Today </h1>
            <Contact />
        </header>
    )
}

export default Header