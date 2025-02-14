import React, { useState, useEffect } from 'react';
import './business.css';

const Business = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(
          `https://newsapi.org/v2/everything?q=business&apiKey=07896219ae6c4a7a8adcb69344bac3f7`
        );
        const data = await response.json();
        setArticles(data.articles);
      } catch (error) {
        console.error('Error fetching news:', error);
      }
    };

    fetchNews();
    const interval = setInterval(fetchNews, 60000); // Fetch news every 60 sec

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className='business'>
      {articles.length > 0 ? (
        articles.map((article, index) => (
          <div className='businessPost' key={index}>
            <img className='businessImg' src={article.urlToImage || 'default.jpg'} alt='' />
            <p>{article.title}</p>
            <p>
              <a href={article.url} target='_blank' rel='noopener noreferrer'>
                <button className='sportbut'>more</button>
              </a>
            </p>
          </div>
        ))
      ) : (
        <p>Loading news...</p>
      )}
    </div>
  );
};

export default Business;
