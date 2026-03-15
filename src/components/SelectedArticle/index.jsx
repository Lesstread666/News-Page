import Image from '../NewsImage'
import styles from './selected-article.module.css'

const SelectedArticle = ({ article, setArticle }) => {

    const handleClick = () => {
        setArticle(null)
    }

    return (
        <div className={styles.card}>
            {article.image && (
                <div className={styles.imageContainer}>
                    <Image imageParameter={article.image} />
                </div>
            )}
            <h2 className={styles.headline}>{article.headline}</h2>

            {article.deck && <p className={styles.deck}>{article.deck}</p>}
            {article.story && <p className={styles.story}>{article.story}</p>}

            <span className={styles.category}>{article.category}</span>

            <p className={styles.backButton} onClick={handleClick}>Back to News</p>
        </div>
    )
}

export default SelectedArticle