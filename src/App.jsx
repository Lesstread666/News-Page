import { useState } from 'react'
import Header from './components/Header'
import Navigation from './components/Navigation'
import NewsContainerAbove from './components/News-Container-Above'
import NewsContainerBelow from './components/News-Container-Below'
import { articles } from './data/news'
import { selectedPageArticles } from './utils/selectedPageArticles'
import SelectedArticle from './components/SelectedArticle'
import SelectedCategory from './components/SelectedCategory'

function App() {

  const [selectedArticle, setSelectedArticle] = useState(null) // for all articles on the page
  const [selectedCategory, setSelectedCategory] = useState(null) // for all navigation categories


  //not refresh news after coming back to main page
  const [pageArticles] = useState(selectedPageArticles(articles))

  const { recentArticles, actualArticle, sportArticles, categoryArticles } = pageArticles

  return (
    <>
      <Header />
      <Navigation setCategory={setSelectedCategory} setArticle={setSelectedArticle} />

      {!selectedArticle && !selectedCategory && (
        <>
          <NewsContainerAbove
            updateFunction={setSelectedArticle}
            recentArticles={recentArticles}
            actualArticle={actualArticle}
            sportArticles={sportArticles} />

          <NewsContainerBelow
            updateFunction={setSelectedArticle}
            categoryArticles={categoryArticles} />
        </>
      )}

      {selectedArticle && <SelectedArticle article={selectedArticle} setArticle={setSelectedArticle} selectedCategory={selectedCategory}/>}
      {!selectedArticle && selectedCategory && <SelectedCategory category={selectedCategory} setCategory={setSelectedCategory} setArticle={setSelectedArticle} />}
    </>
  )
}

export default App
