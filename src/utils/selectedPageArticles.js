export function selectedPageArticles(articles) {
    const pageArticles = [...articles]

    pageArticles.sort(() => Math.random() - 0.5)

    //Recent news
    const recentArticles = pageArticles
        .filter(article => article.category !== "sport")
        .slice(0, 4)

    //Remove articles from copied array
    recentArticles.forEach(article => {
        const index = pageArticles.indexOf(article)
        if (index !== -1) {
            pageArticles.splice(index, 1)
        }
    })

    //Actual news
    const actualArticle = pageArticles.splice(0, 1)[0]

    //Sport news
    const sportArticles = pageArticles
        .filter(article => article.category === "sport")
        .splice(0, 2)

    //Remove articles from copied array
    sportArticles.forEach(article => {
        const index = pageArticles.indexOf(article)
        if (index !== -1) {
            pageArticles.splice(index, 1)
        }
    })

    //Category news
    const categories = [...new Set(articles.map(article => article.category))]

    const categoryArticles = categories.map(category => {

        const categoryArticles = pageArticles
            .filter(article => article.category === category)
            .slice(0, 3)

        return {
            category,
            articles: categoryArticles
        }
    })

    return {
        recentArticles,
        actualArticle,
        sportArticles,
        categoryArticles
    }
}