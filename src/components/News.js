import { useEffect, useState } from 'react';
import { Badge } from 'react-bootstrap';
import NewsList from './NewsList';

const News = ({ Categories }) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    if (!Categories) return; // avoid empty fetch

    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${Categories}&apiKey=${process.env.REACT_APP_API_KEY}`;

    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setArticles(data.articles || []);
      })
      .catch(err => {
        console.error("Error fetching news:", err);
      });
  }, [Categories]);

  return (
    <div>
      <h3 className="text-center mt-3">
        Latest <Badge bg="success">News</Badge>
      </h3>
      {articles.length > 0 ? (
        articles.map((news, index) => (
          <NewsList
            key={index}
            authorname={news.author}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        ))
      ) : (
        <p className="text-center mt-3">No news available.</p>
      )}
    </div>
  );
};

export default News;
