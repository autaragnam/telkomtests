import axios from "axios";

const api = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
  },
});

/**
 * Search repositories
 * @param {string} q
 * @param {number} page
 * @param {number} perPage
 */
export const searchRepos = (q, page = 1, perPage = 20) =>
  api.get(`/search/repositories`, {
    params: { q, page, per_page: perPage },
  });

/** Repo detail */
export const getRepoDetail = (owner, repo) => api.get(`/repos/${owner}/${repo}`);

/** User profile */
export const getUserProfile = (username) => api.get(`/users/${username}`);

export default api;
