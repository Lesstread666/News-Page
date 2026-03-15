import styles from './news-container-below.module.css'
import CategoryNewsContainer from '../CategoryNews-Container'

const NewsContainerBelow = ({ categoryArticles, updateFunction }) => {
    return (
        <div className={styles.newsContainerBelow}>
            <CategoryNewsContainer categoryArticles={categoryArticles} setArticle={updateFunction} />

        </div>
    )
}

export default NewsContainerBelow