import styles from './socials.module.css'

const Socials = () => {
    return (
         <div className={styles.socials}>
            <a href="https://facebook.com" aria-label="Facebook">
                <img src="/socials/logo-facebook.png" alt="Facebook" />
            </a>
            <a href="https://youtube.com" aria-label="Youtube">
                <img src="/socials/logo-youtube.png" alt="Youtube" />
            </a>
            <a href="https://instagram.com" aria-label="Instagram">
                <img src="/socials/logo-instagram.png" alt="Instagram" />
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn">
                <img src="/socials/logo-linkedin.png" alt="LinkedIn" />
            </a>
        </div>
    )
}

export default Socials