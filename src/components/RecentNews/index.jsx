import styles from "./recent-news.module.css"

const RecentNews = ({headline, deck, category, onClick }) => {

    return (

        <article onClick={onClick} className={styles.articleRecentNews}>

            <h2 className={styles.headline}>{headline}</h2>

            <p className={styles.deck}>{deck}</p>

            <span className={styles.category}>{category}</span>

        </article>
    )
}

export default RecentNews