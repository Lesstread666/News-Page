import NewsCard from '../NewsCard'

const ActualNewsContainer = ({ article, setArticle  }) => {

    if (!article) return null

    const handleClick = () => {
    setArticle(article)
    }

    return (<NewsCard 
        onClick={handleClick}
        headline={article.headline}
        image={article.image}
        deck={article.deck}
        story={article.story}
        category={article.category} /> 
    )
}

export default ActualNewsContainer      
