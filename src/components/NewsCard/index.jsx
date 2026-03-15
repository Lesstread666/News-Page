import styles from './news-card.module.css'
import Image from '../NewsImage'

const NewsCard = ({ headline, image, deck, story, category, onClick }) => {

    return (
        <article
            onClick={onClick}
            className={styles.card}>
            {image && <Image imageParameter={image} />}

            <h2 className={styles.headline}>{headline}</h2>

            {deck && <p className={styles.deck}>{deck}</p>}
            {story && <p className={styles.story}>{story}</p>}

            <span className={styles.category}>{category}</span>
        </article>
    )
}

export default NewsCard