import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  // 🌄 HERO SLIDES (FIXED + ANIMATED)
  const heroSlides = [
    {
    name: "lumbini",
    image:
     "https://cdn.kimkim.com/files/a/article_images/images/e8ec67f6bc9ab8f8e4f1ac868992e5eb773d216b/big-8fb97ea8663986559702dcfcd4dd51f8.jpg",
    desc: "Birthplace of Lord Buddha",
  },
    {
      name: "Chitwan National Park",
      image:
        "https://thrillingtravel.in/wp-content/uploads/2018/12/One-horned-Rhino_Chitwan-National-Park.jpg",
      desc: "Jungle safari and one-horned rhinoceros",
    },
    {
      name: "Kathmandu",
      image:
        "https://thetravelbible.com/wp-content/uploads/2023/01/top-UNESCO-world-heritage-sites-kathmandu-valley.jpg",
      desc: "Capital city full of temples and heritage sites",
    },
    {
      name: "nagarkot",
      image:
        "https://www.relaxgetaways.com/uploads/img/nagarkot-hiking-with-sunrise-1.jpeg",
      desc: "Sunrise view of Himalayas and Kathmandu valley",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3500);

    return () => clearInterval(t);
  }, []);

  // 📍 DESTINATIONS
  const destinations = [
    { name: "Kathmandu", price: 30000, desc: "Cultural capital" },
    { name: "Pokhara", price: 25000, desc: "Lakes & mountains" },
    { name: "Mount Everest", price: 50000, desc: "Highest peak" },
    { name: "Chitwan", price: 20000, desc: "Jungle safari" },
  ];

  // 💳 BOOKING
  const bookNow = (place) => {
    localStorage.setItem("booking", JSON.stringify(place));
    alert(`Selected: ${place.name}`);
    navigate("/checkout");
  };

  // 🤖 AI CHAT
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const botReply = (text) => {
    const t = text.toLowerCase();

    if (t.includes("everest")) return "🏔 Everest is the highest mountain in the world.";
    if (t.includes("pokhara")) return "🚤 Pokhara is famous for lakes and paragliding.";
    if (t.includes("chitwan")) return "🐘 Chitwan is best for jungle safari.";
    return "✈️ Ask me about Nepal destinations!";
  };

  const sendMessage = () => {
    if (!msg) return;

    const reply = botReply(msg);
    setChat([...chat, { user: msg, bot: reply }]);
    setMsg("");
  };

  return (
    <div>

      {/* 🌄 HERO (ANIMATED FIXED) */}
      <section
        style={{
          height: "90vh",
          backgroundImage: `url(${heroSlides[index].image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          transition: "all 0.8s ease-in-out",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.55)",
            padding: "25px",
            borderRadius: "12px",
            animation: "fadeIn 1s ease-in-out",
          }}
        >
          <h1 style={{ fontSize: "40px" }}>
            {heroSlides[index].name}
          </h1>

          <p>{heroSlides[index].desc}</p>

          <button className="btn" onClick={() => navigate("/destinations")}>
            📍 Explore Now
          </button>
        </div>
      </section>

      {/* 📍 DESTINATIONS */}
      <section className="section">
        <h2>Top Destinations</h2>

        <div className="cards">
          {destinations.map((d, i) => (
            <div className="card" key={i}>
              <h3>{d.name}</h3>
              <p>{d.desc}</p>
              <p>💰 Rs. {d.price}</p>

              <button className="btn" onClick={() => bookNow(d)}>
                💳 Book Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 🤖 AI CHAT */}
      <section className="section">
        <h2>🤖 Travel Assistant</h2>

        <div style={{ maxWidth: "500px", margin: "auto" }}>
          <div style={{ minHeight: "150px", border: "1px solid #ccc", padding: "10px" }}>
            {chat.map((c, i) => (
              <div key={i}>
                <p><b>You:</b> {c.user}</p>
                <p><b>Bot:</b> {c.bot}</p>
                <hr />
              </div>
            ))}
          </div>

          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Ask about Nepal..."
            style={{ width: "70%", padding: "10px" }}
          />

          <button className="btn" onClick={sendMessage}>
            Send
          </button>
        </div>
      </section>

      {/* ✨ ANIMATION CSS */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(1.1);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>

    </div>
  );
}

export default Home;