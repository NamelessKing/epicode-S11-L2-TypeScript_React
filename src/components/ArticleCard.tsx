import type { Article } from "../types/api";
import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  const navigate = useNavigate();

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("it-IT", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleClick = () => {
    navigate(`/article/${article.id}`);
  };

  return (
    <Card className="h-100 article-card" onClick={handleClick}>
      <Card.Img variant="top" src={article.image_url} alt={article.title} />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="mb-2">{article.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {article.news_site} • {formatDate(article.published_at)}
        </Card.Subtitle>
        <Card.Text className="flex-grow-1">
          {article.summary.length > 150
            ? `${article.summary.substring(0, 150)}...`
            : article.summary}
        </Card.Text>
        {article.featured && (
          <span className="badge bg-warning text-dark mt-2 align-self-start">
            Featured
          </span>
        )}
      </Card.Body>
    </Card>
  );
};

export default ArticleCard;
