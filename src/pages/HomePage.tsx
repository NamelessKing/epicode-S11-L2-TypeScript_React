import { useState, useEffect } from "react";
import { Container, Row, Col, Spinner, Alert, Button } from "react-bootstrap";
import type { Article } from "../types/api";
import { fetchArticles } from "../services/api";
import ArticleCard from "../components/ArticleCard";

const HomePage = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const LIMIT = 12;

  const loadArticles = async (currentOffset: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchArticles(LIMIT, currentOffset);

      if (currentOffset === 0) {
        setArticles(data.results);
      } else {
        setArticles((prev) => [...prev, ...data.results]);
      }

      setHasMore(data.next !== null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load articles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles(0);
  }, []);

  const handleLoadMore = () => {
    const newOffset = offset + LIMIT;
    setOffset(newOffset);
    loadArticles(newOffset);
  };

  if (loading && articles.length === 0) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3">Loading articles...</p>
      </Container>
    );
  }

  if (error && articles.length === 0) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Articles</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4 text-center">Spaceflight News</h1>
      <p className="text-center text-muted mb-4">
        Latest news and updates from the spaceflight industry
      </p>

      <Row xs={1} md={2} lg={3} className="g-4">
        {articles.map((article) => (
          <Col key={article.id}>
            <ArticleCard article={article} />
          </Col>
        ))}
      </Row>

      {hasMore && (
        <div className="text-center mt-4">
          <Button variant="primary" onClick={handleLoadMore} disabled={loading}>
            {loading ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                  className="me-2"
                />
                Loading...
              </>
            ) : (
              "Load More Articles"
            )}
          </Button>
        </div>
      )}
    </Container>
  );
};

export default HomePage;
