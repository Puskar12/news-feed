import React, { useState, useEffect } from 'react';
import './techinfo.css';

const Techinfo = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    // Function to fetch tech news data
    const fetchNews = async () => {
      try {
        const response = await fetch('https://newsapi.org/v2/everything?q=tech&apiKey=07896219ae6c4a7a8adcb69344bac3f7');
        const data = await response.json();
        setArticles(data.articles); // Set the fetched articles to state
      } catch (error) {
        console.error('Error fetching the news:', error);
      }
    };

    fetchNews(); // Fetch the news when the component mounts
  }, []); // Empty dependency array means this effect runs once, similar to componentDidMount

  return (
    <div className='techno'>
      {articles.length>0?(
        articles.map((article, index) => (
          <div className='technoPost' key={index}>
            <img className='technoImg' src={article.urlToImage || '/defaultImage.jpg'} alt={article.title} />
            <p>{article.title}</p>
            <p>
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                <button className='sportbut'>
                  more
                </button>
              </a>
            </p>
          </div>
        ))
      ):(
        <p>Loading news...</p>
      )}
    </div>
  );
};

export default Techinfo;
