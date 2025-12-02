import type { Article, PaginatedArticleList } from "../types/api";

const BASE_URL = "https://api.spaceflightnewsapi.net/v4";

/**
 * Fetch a paginated list of articles from the Spaceflight News API
 * @param limit Number of results to return per page
 * @param offset The initial index from which to return the results
 * @returns Promise with paginated article list
 */
export const fetchArticles = async (
  limit: number = 10,
  offset: number = 0
): Promise<PaginatedArticleList> => {
  try {
    const response = await fetch(
      `${BASE_URL}/articles?limit=${limit}&offset=${offset}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: PaginatedArticleList = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching articles:", error);
    throw error;
  }
};

/**
 * Fetch a single article by ID from the Spaceflight News API
 * @param id The unique article ID
 * @returns Promise with article data
 */
export const fetchArticleById = async (id: number): Promise<Article> => {
  try {
    const response = await fetch(`${BASE_URL}/articles/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Article = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching article ${id}:`, error);
    throw error;
  }
};

/**
 * Search articles by query string
 * @param query Search phrase for title or summary
 * @param limit Number of results to return
 * @returns Promise with paginated article list
 */
export const searchArticles = async (
  query: string,
  limit: number = 10
): Promise<PaginatedArticleList> => {
  try {
    const response = await fetch(
      `${BASE_URL}/articles?search=${encodeURIComponent(query)}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: PaginatedArticleList = await response.json();
    return data;
  } catch (error) {
    console.error("Error searching articles:", error);
    throw error;
  }
};
