export default function handler(req, res) {
  const q = (req.query.q || "").toLowerCase();

  const data = [
    {
      id: "apotheosis",
      slug: "apotheosis",
      judul: "Apotheosis",
      nama: "Apotheosis",
      title: "Apotheosis",
      poster: "https://placehold.co/300x450/png?text=Apotheosis",
      gambar: "https://placehold.co/300x450/png?text=Apotheosis",
      sampul: "https://placehold.co/300x450/png?text=Apotheosis",
      sinopsis: "Luo Zheng berjuang naik ke puncak dunia bela diri.",
      deskripsi: "Luo Zheng berjuang naik ke puncak dunia bela diri.",
      tahun: "2022",
      tahun_rilis: "2022",
      episode: "100",
      total_episode: "100",
      status: "Ongoing",
      peringkat: "8.5",
      skor: "8.5",
      genre: ["Action", "Fantasy"],
      url: "#",
      link: "#"
    },
    {
      id: "perfect-world",
      slug: "perfect-world",
      judul: "Perfect World",
      nama: "Perfect World",
      title: "Perfect World",
      poster: "https://placehold.co/300x450/png?text=Perfect+World",
      gambar: "https://placehold.co/300x450/png?text=Perfect+World",
      sampul: "https://placehold.co/300x450/png?text=Perfect+World",
      sinopsis: "Shi Hao lahir dengan tulang supreme dan menantang langit.",
      deskripsi: "Shi Hao lahir dengan tulang supreme dan menantang langit.",
      tahun: "2021",
      tahun_rilis: "2021",
      episode: "200",
      total_episode: "200",
      status: "Ongoing",
      peringkat: "8.8",
      skor: "8.8",
      genre: ["Action", "Adventure"],
      url: "#",
      link: "#"
    }
  ];

  const hasil = q ? data.filter(d => d.judul.toLowerCase().includes(q)) : data;

  res.status(200).json({
    status: true,
    results: hasil,
    data: hasil,
    result: hasil,
    hasil: hasil,
    daftar: hasil,
    items: hasil
  });
}
