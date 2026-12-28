export default async function handler(req, res) {
  const q = (req.query.q || "Apotheosis").trim();

  const query = `
    query ($search: String) {
      Page(page: 1, perPage: 24) {
        media(search: $search, type: ANIME, countryOfOrigin: "CN", sort: SEARCH_MATCH) {
          id
          title { romaji english native }
          coverImage { extraLarge large }
          description(asHtml: false)
          seasonYear
          episodes
          status
          averageScore
          genres
          siteUrl
        }
      }
    }
  `;

  try {
    const r = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ query, variables: { search: q } })
    });

    const json = await r.json();
    const media = json?.data?.Page?.media || [];

    const results = media.map((m) => {
      const judul = m.title.english || m.title.romaji || m.title.native || "Tanpa Judul";
      const gambar = m.coverImage.extraLarge || m.coverImage.large || "";
      const skor = m.averageScore ? (m.averageScore / 10).toFixed(1) : "-";
      const status = m.status === "RELEASING" ? "Ongoing" : m.status === "FINISHED" ? "Completed" : (m.status || "Donghua");
      const deskripsi = (m.description || "Sinopsis belum tersedia.").replace(/<[^>]*>/g, "");

      return {
        id: String(m.id),
        slug: String(m.id),
        judul,
        nama: judul,
        title: judul,
        poster: gambar,
        gambar,
        sampul: gambar,
        image: gambar,
        sinopsis: deskripsi,
        deskripsi,
        synopsis: deskripsi,
        tahun: m.seasonYear ? String(m.seasonYear) : "",
        tahun_rilis: m.seasonYear ? String(m.seasonYear) : "",
        year: m.seasonYear || "",
        episode: m.episodes ? String(m.episodes) : "?",
        total_episode: m.episodes ? String(m.episodes) : "?",
        episodes: m.episodes || "?",
        status,
        peringkat: skor,
        skor,
        rating: skor,
        genre: m.genres || [],
        genres: m.genres || [],
        url: m.siteUrl || "#",
        link: m.siteUrl || "#"
      };
    });

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    return res.status(200).json({
      status: true,
      success: true,
      query: q,
      results,
      data: results
    });
  } catch (e) {
    return res.status(500).json({
      status: false,
      success: false,
      message: e.message,
      results: [],
      data: []
    });
  }
}
