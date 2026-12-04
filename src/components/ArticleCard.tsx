import React from 'react';
import { Link } from 'react-router-dom';

interface ArticleCardProps {
  image: string | string[];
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

      <div className="article-images">
  {Array.isArray(image) ? (
    image.map((src, index) => (
      <img
        key={index}
        src={src}
        alt={`${title} - Photo ${index + 1}`}
      />
    ))
  ) : (
    <img src={image} alt={title} />
  )}
</div>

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