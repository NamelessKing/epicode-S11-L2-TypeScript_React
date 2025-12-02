import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Spinner,
  Alert,
  Button,
  Badge,
  Card,
} from "react-bootstrap";
import type { Article } from "../types/api";
import { fetchArticleById } from "../services/api";

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadArticle = async () => {
      if (!id) {
        setError("Article ID not provided");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await fetchArticleById(parseInt(id, 10));
        setArticle(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load article");
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("it-IT", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3">Loading article...</p>
      </Container>
    );
  }

  if (error || !article) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Article</Alert.Heading>
          <p>{error || "Article not found"}</p>
          <Button variant="outline-danger" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button
        variant="outline-primary"
        onClick={() => navigate("/")}
        className="mb-4"
      >
        ← Back to Articles
      </Button>

      <Row>
        <Col lg={8} className="mx-auto">
          {article.featured && (
            <Badge bg="warning" text="dark" className="mb-3">
              Featured Article
            </Badge>
          )}

          <h1 className="mb-3">{article.title}</h1>

          <div className="text-muted mb-4">
            <strong>{article.news_site}</strong>
            <br />
            Published: {formatDate(article.published_at)}
            <br />
            Updated: {formatDate(article.updated_at)}
          </div>

          <img
            src={article.image_url}
            alt={article.title}
            className="img-fluid rounded mb-4 w-100 detail-image"
          />

          <p className="lead">{article.summary}</p>

          {article.authors.length > 0 && (
            <Card className="mb-4">
              <Card.Body>
                <Card.Title>Authors</Card.Title>
                {article.authors.map((author, index) => (
                  <div key={index} className="mb-2">
                    <strong>{author.name}</strong>
                    {author.socials && (
                      <div className="mt-1">
                        {author.socials.x && (
                          <a
                            href={author.socials.x}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="me-2"
                          >
                            X/Twitter
                          </a>
                        )}
                        {author.socials.linkedin && (
                          <a
                            href={author.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="me-2"
                          >
                            LinkedIn
                          </a>
                        )}
                        {author.socials.youtube && (
                          <a
                            href={author.socials.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="me-2"
                          >
                            YouTube
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </Card.Body>
            </Card>
          )}

          {article.launches.length > 0 && (
            <Card className="mb-4">
              <Card.Body>
                <Card.Title>Related Launches</Card.Title>
                {article.launches.map((launch, index) => (
                  <div key={index}>
                    <Badge bg="info" className="me-2">
                      {launch.provider}
                    </Badge>
                    Launch ID: {launch.launch_id}
                  </div>
                ))}
              </Card.Body>
            </Card>
          )}

          {article.events.length > 0 && (
            <Card className="mb-4">
              <Card.Body>
                <Card.Title>Related Events</Card.Title>
                {article.events.map((event, index) => (
                  <div key={index}>
                    <Badge bg="success" className="me-2">
                      {event.provider}
                    </Badge>
                    Event ID: {event.event_id}
                  </div>
                ))}
              </Card.Body>
            </Card>
          )}

          <div className="mt-4">
            <Button
              variant="primary"
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Full Article on {article.news_site}
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default DetailPage;
