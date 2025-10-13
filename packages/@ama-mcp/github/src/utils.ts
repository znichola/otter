export interface GithubToolOptions {
  /**
   * GitHub authentication token
   */
  githubToken: string;
}

export interface GitHubSpecificRepositoryToolOptions extends GithubToolOptions {
  /**
   * GitHub repository organization
   */
  owner: string;
  /**
   * GitHub repository name
   */
  repo: string;
}
