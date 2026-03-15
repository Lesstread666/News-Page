import Image from '../NewsImage'
import styles from './selected-category.module.css'
import { articles } from '../../data/news'

const SelectedCategory = ({ category, setCategory, setArticle }) => {

    const filteredArticles = articles.filter(
        article => article.category === category
    )

    const handleBackClick = () => {
        setCategory(null)
    }

    return (
        <div className={styles.card}>
            <h2 className={styles.categoryTitle}>{category.toUpperCase()}</h2>

            {filteredArticles.map((article, index) => {
                const handleArticleClick = () => {
                    setArticle(article)
                }

                return (
                    <div key={index} className={styles.card} onClick={handleArticleClick}>

                        {article.image && (
                            <div className={styles.imageContainer}>
                                <Image imageParameter={article.image} />
                            </div>
                        )}

                        <h2 className={styles.headline}>{article.headline}</h2>

                        {article.deck && <p className={styles.deck}>{article.deck}</p>}

                        {article.story && <p className={styles.story}>{article.story}</p>}

                        <span className={styles.category}>
                            {article.category}
                        </span>

                    </div>
                )
            })}

            <p className={styles.backButton} onClick={handleBackClick}>
                Back to News
            </p>
        </div>
    )
}

export default SelectedCategory