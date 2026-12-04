import React from 'react';
import { Link } from 'react-router-dom';

interface ArticleCardProps {
  image: string;
  title: string;
  byline: string;
  author: string;
  date: string;
  link: string;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  image,
  title,
  byline,
  author,
  date,
  link
}) => {
  return (
    <Link to={link} className="article-card">

      <img
        src={image}
        alt={title}
        className="article-image"
      />

      <div className="article-content">

        <h3 className="article-title">
          {title}
        </h3>

        <p className="article-byline">
          {byline}
        </p>

        <p className="article-author">
          By {author}
        </p>

        <p className="article-date">
          {date}
        </p>

      </div>
    </Link>
  );
};