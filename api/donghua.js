export default function handler(req, res) {
  const q = (req.query.q || req.query.query || req.query.search || "").toLowerCase();

  const data = [
    {
      title: "Apotheosis",
      name: "Apotheosis",
      slug: "apotheosis",
      url: "#",
      link: "#",
      cover: "https://placehold.co/300x450/png?text=Apotheosis",
      image: "https://placehold.co/300x450/png?text=Apotheosis",
      poster: "https://placehold.co/300x450/png?text=Apotheosis",
      thumbnail: "https://placehold.co/300x450/png?text=Apotheosis",
      episode: "Episode 100",
      status: "Ongoing",
      type: "Donghua"
    },
    {
      title: "Perfect World",
      name: "Perfect World",
      slug: "perfect-world",
      url: "#",
      link: "#",
      cover: "https://placehold.co/300x450/png?text=Perfect+World",
      image: "https://placehold.co/300x450/png?text=Perfect+World",
      poster: "https://placehold.co/300x450/png?text=Perfect+World",
      thumbnail: "https://placehold.co/300x450/png?text=Perfect+World",
      episode: "Episode 200",
      status: "Ongoing",
      type: "Donghua"
    }
  ];

  const results = q ? data.filter(d => d.title.toLowerCase().includes(q)) : data;

  res.status(200).json({
    status: true,
    message: "API DonghuaVerse jalan bre",
    results,
    data: results,
    result: results
  });
}
