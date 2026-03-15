import styles from './navigation.module.css'
import { formatter } from '../../utils/formatDate';

const navItems = ['Home', 'Sweden', 'Sport', 'Crime', 'World', 'Entertainment'];

const Navigation = ({ setCategory, setArticle }) => {
    const handleClick = (category) => {

        setArticle(null)

        if (category === 'Home') {
            setCategory(null)
        } else {
            setCategory(category.toLowerCase())
        }
    }
    return (
        <ul className={styles.navbar}>
            {navItems.map((category, index) => (
                <li key={index}>
                    <a className={styles.navItem}
                        onClick={() => handleClick(category)}>
                        {category}
                    </a>
                </li>
            ))}
            <li>
                <span className={styles.navDate}>
                    {formatter.format(new Date())}
                </span>
            </li>
        </ul>
    );
}

export default Navigation;