import React, { useState, useEffect } from 'react';
import './politic.css';

const Politics = () => {
  const [news, setNews] = useState([]);

  // Fetch news articles from NewsAPI (or any other API)
  const fetchNews = async () => {
    const response = await fetch(`https://newsapi.org/v2/everything?q=politics&apiKey=07896219ae6c4a7a8adcb69344bac3f7`);
    const data = await response.json();
    setNews(data.articles); // Set fetched articles to state
  };

  useEffect(() => {
    fetchNews(); // Fetch news initially
    const interval = setInterval(fetchNews, 60000); // Fetch news every 60 seconds

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, []);

  return (
    <div className='politic'>
      {news.length > 0 ? (
        news.map((article, index) => (
          <div key={index} className='politicPost'>
            <img className='politicImg' src={article.urlToImage || 'default-image.jpg'} alt='' />
            <p>{article.title}</p>
            <p>
              <a href={article.url}>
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

export default Politics;
