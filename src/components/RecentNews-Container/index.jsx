import RecentNews from "../RecentNews"

const RecentNewsContainer = ({ articles, setArticle }) => {
    return (
        //map through it to get already build structure of what we want to show from data 
        <div>
            {articles.map((article, index) => {
                const handleClick = () => {
                    setArticle(article)
                }

                return (
                    <RecentNews
                        key={index}
                        onClick={handleClick}
                        headline={article.headline}
                        deck={article.deck}
                        category={article.category}
                    />
                )
            })}
        </div>
    )
}
    

export default RecentNewsContainer