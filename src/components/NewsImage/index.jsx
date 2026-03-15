import { getImageURL } from '../../utils/getImage'
import styles from './image-news.module.css'


const Image = ({imageParameter}) => {
    if (imageParameter) {
        return <img className={styles.newsImage} src={getImageURL(imageParameter)} />
    }
    return <div>
        <p className={styles.imageError}> Image was not found</p>
    </div>
}

export default Image