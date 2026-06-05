import React from "react";

function Destinations() {
  const destinations = [
    {
      name: "Kathmandu",
      price: 30000,
      image:
        "https://thetravelbible.com/wp-content/uploads/2023/01/top-UNESCO-world-heritage-sites-kathmandu-valley.jpg",
      map: "https://www.google.com/maps?q=Kathmandu+Nepal",
      description: "Capital city with UNESCO World Heritage Sites.",
    },
    {
      name: "Pokhara",
      price: 25000,
      image:
        "https://tse4.mm.bing.net/th/id/OIP.Z91zeBBEhTJhRJS5TUlzbQHaFP",
      map: "https://www.google.com/maps?q=Pokhara+Nepal",
      description: "Famous for Phewa Lake and Annapurna views.",
    },
    {
      name: "Mount Everest",
      price: 50000,
      image:
        "https://tse4.mm.bing.net/th/id/OIP.s1CAr5eVwP8dQbhWhiWvpQHaEK",
      map: "https://www.google.com/maps?q=Mount+Everest+Nepal",
      description: "Highest mountain in the world.",
    },
    {
      name: "Chitwan National Park",
      price: 20000,
      image:
        "https://thrillingtravel.in/wp-content/uploads/2018/12/One-horned-Rhino_Chitwan-National-Park.jpg",
      map: "https://www.google.com/maps?q=Chitwan+National+Park+Nepal",
      description: "Jungle safari and one-horned rhinoceros.",
    },
    {
      name: "Lumbini",
      price: 18000,
      image:
        "https://cdn.kimkim.com/files/a/article_images/images/e8ec67f6bc9ab8f8e4f1ac868992e5eb773d216b/big-8fb97ea8663986559702dcfcd4dd51f8.jpg",
      map: "https://www.google.com/maps?q=Lumbini+Nepal",
      description: "Birthplace of Lord Buddha.",
    },
    {
      name: "Janakpur",
      price: 11200,
      image:
        "https://tse1.mm.bing.net/th/id/OIP.-Gg8fXT2tii7Nai-KhqoRgHaEO",
      map: "https://www.google.com/maps?q=Janakpur+Nepal",
      description: "Historic Janaki Temple and Mithila culture.",
    },
    {
      name: "Rara Lake",
      price: 22000,
      image:
        "https://businesshaunt.com/wp-content/uploads/2023/10/Rara-Lake-760x380.jpg",
      map: "https://www.google.com/maps?q=Rara+Lake+Nepal",
      description: "Nepal's largest and most beautiful lake.",
    },
    {
      name: "Mustang",
      price: 35000,
      image:
        "https://media.istockphoto.com/id/925353592/photo/indus-valley-in-ladakh-northern-india-seen-from-stakna-gompa.jpg",
      map: "https://www.google.com/maps?q=Mustang+Nepal",
      description: "Ancient Himalayan kingdom with desert landscapes.",
    },
    {
      name: "Ilam",
      price: 15000,
      image:
        "https://th.bing.com/th/id/R.c73bef93af3c4f11688b345c34562810",
      map: "https://www.google.com/maps?q=Ilam+Nepal",
      description: "Beautiful tea gardens and green hills.",
    },
    {
      name: "Bandipur",
      price: 10000,
      image:
        "https://www.holidaynepal.com/nepal/images/bandipur-village.jpg",
      map: "https://www.google.com/maps?q=Bandipur+Nepal",
      description: "Traditional Newari hill town.",
    },
    {
      name: "Nagarkot",
      price: 12000,
      image:
        "https://www.relaxgetaways.com/uploads/img/nagarkot-hiking-with-sunrise-1.jpeg",
      map: "https://www.google.com/maps?q=Nagarkot+Nepal",
      description: "Famous Himalayan sunrise viewpoint.",
    },
    {
      name: "Gosaikunda",
      price: 15000,
      image:
        "https://sp-ao.shortpixel.ai/client/q_lossless,ret_img,w_768/https://www.insidehimalayas.com/wp-content/uploads/2019/07/Gosaikunda-2.jpg",
      map: "https://www.google.com/maps?q=Gosaikunda+Nepal",
      description: "Sacred alpine lake destination.",
    },
  ];

  const fallbackImage =
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=8";

  // 💳 CLEAN PAYMENT FUNCTION (improved)
  const handlePayment = (place) => {
    const confirmPay = window.confirm(
      `Do you want to book ${place.name} for Rs. ${place.price}?`
    );

    if (!confirmPay) return;

    alert(`Redirecting to payment gateway for ${place.name}...`);

    // 👉 Replace this with real payment (Khalti / eSewa / Stripe)
    window.open("https://example.com/payment", "_blank");
  };

  return (
    <section className="section">
      <h2>Top Tourist Destinations in Nepal</h2>

      <div className="cards">
        {destinations.map((place, index) => (
          <div
            className="card"
            key={index}
            style={{ cursor: "pointer" }}
            onClick={() => window.open(place.map, "_blank")}
          >
            <img
              src={place.image}
              alt={place.name}
              loading="lazy"
              onError={(e) => {
                e.target.src = fallbackImage;
              }}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h3>{place.name}</h3>
            <p>{place.description}</p>

            <p>💰 Rs. {place.price}</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open(place.map, "_blank");
              }}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                border: "none",
                background: "#0f172a",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              📍 View on Map
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePayment(place);
              }}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                border: "none",
                background: "#16a34a",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              💳 Book Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;