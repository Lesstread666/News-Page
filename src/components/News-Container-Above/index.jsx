import styles from './news-container-above.module.css'
import RecentNewsContainer from '../RecentNews-Container'
import ActualNewsContainer from '../ActualNews-Container'
import SportNewsContainer from '../SportNews-Container'

const NewsContainerAbove = ({ recentArticles, actualArticle, sportArticles, updateFunction }) => {

    return (
        <div className={styles.newsContainerAbove}>
            <RecentNewsContainer articles={recentArticles} setArticle={updateFunction} />

            <ActualNewsContainer article={actualArticle} setArticle={updateFunction} />

            <SportNewsContainer articles={sportArticles} setArticle={updateFunction} />
        </div>
    )
}

export default NewsContainerAbove