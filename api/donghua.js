export default async function handler(req, res) {
  const q = (req.query.q || "").trim();

  const query = `
    query ($search: String, $sort: [MediaSort]) {
      Page(page: 1, perPage: 50) {
        media(search: $search, type: ANIME, countryOfOrigin: "CN", sort: $sort) {
          id
          title { romaji english native }
          coverImage { extraLarge large }
          bannerImage
          description(asHtml: false)
          seasonYear
          episodes
          status
          averageScore
          genres
          siteUrl
          trailer { id site thumbnail }
        }
      }
    }
  `;

  const variables = q
    ? { search: q, sort: ["SEARCH_MATCH"] }
    : { sort: ["TRENDING_DESC"] };

  try {
    const r = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ query, variables })
    });

    const json = await r.json();
    const media = json?.data?.Page?.media || [];

    const statusMap = {
      RELEASING: "Ongoing",
      FINISHED: "Completed",
      NOT_YET_RELEASED: "Coming Soon",
      CANCELLED: "Cancelled",
      HIATUS: "Hiatus"
    };

    const results = media.map((m) => {
      const judul = m.title.english || m.title.romaji || m.title.native || "Tanpa Judul";
      const gambar = m.coverImage.extraLarge || m.coverImage.large || "";
      const skor = m.averageScore ? (m.averageScore / 10).toFixed(1) : "-";
      const deskripsi = (m.description || "Sinopsis belum tersedia.").replace(/<[^>]*>/g, "");
      const trailerId = m.trailer && m.trailer.site === "youtube" ? m.trailer.id : "";
      const trailer = trailerId ? "https://www.youtube.com/embed/" + trailerId + "?autoplay=1&rel=0" : "";

      return {
        id: String(m.id),
        judul, title: judul,
        poster: gambar, gambar, image: gambar,
        banner: m.bannerImage || gambar,
        sinopsis: deskripsi, deskripsi,
        tahun: m.seasonYear ? String(m.seasonYear) : "",
        year: m.seasonYear || "",
        episode: m.episodes ? String(m.episodes) : "?",
        episodes: m.episodes || "?",
        status: statusMap[m.status] || m.status || "Donghua",
        skor, rating: skor,
        genre: m.genres || [], genres: m.genres || [],
        trailer, trailerId,
        url: m.siteUrl || "#", link: m.siteUrl || "#"
      };
    });

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    return res.status(200).json({ status: true, success: true, query: q, results, data: results });
  } catch (e) {
    return res.status(500).json({ status: false, success: false, message: e.message, results: [], data: [] });
  }
}
