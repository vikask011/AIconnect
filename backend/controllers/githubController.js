import fetch from "node-fetch";

// Helper function to fetch README.md from repo
async function fetchReadme(username, repoName) {
  let urls = [
    `https://raw.githubusercontent.com/${username}/${repoName}/main/README.md`,
    `https://raw.githubusercontent.com/${username}/${repoName}/master/README.md`
  ];

  for (let url of urls) {
    const res = await fetch(url);
    if (res.ok) return await res.text();
  }
  return "No README.md found";
}

export const getUserReposWithReadmes = async (req, res) => {
  try {
    const { username } = req.params;

    // Step 1: Fetch all repos
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await reposRes.json();

    if (!Array.isArray(repos)) {
      return res.status(404).json({ message: "User not found or no repos" });
    }

    // Step 2: Fetch README for each repo
    const reposWithReadme = [];
    for (let repo of repos) {
      const readme = await fetchReadme(username, repo.name);
      reposWithReadme.push({ name: repo.name, readme });
    }

    res.json(reposWithReadme);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
