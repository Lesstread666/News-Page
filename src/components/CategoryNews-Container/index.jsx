import { articles } from '../../data/news'
import NewsCard from '../NewsCard'
import styles from './category-news-container.module.css'

const CategoryNewsContainer = ({ categoryArticles, setArticle }) => {

    return (
        //map through it to get already build structure of what we want to show from data 
        <div>
            {categoryArticles.map(item => (
                <div key={item.category} className={styles.categorySection}>
                    <h2 className={styles.categoryHeading}>{item.category.toUpperCase()}</h2>
                    <div className={styles.cards}>

                        {item.articles.map((article, index) => {

                            const handleClick = () => {
                                setArticle(article)
                            }
                            return (
                                <NewsCard
                                    key={index}
                                    onClick={handleClick}
                                    headline={article.headline}
                                    image={article.image}
                                    deck={article.deck}
                                    category={article.category}
                                />
                            )

                        })}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CategoryNewsContainer