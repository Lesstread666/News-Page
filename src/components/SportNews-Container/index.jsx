import NewsCard from '../NewsCard'

const SportNewsContainer = ({ articles, setArticle }) => {

    return (
        //map through it to get already build structure of what we want to show from data 
        <div>
            {articles.map((article, index) => {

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
    )
}

export default SportNewsContainer