import React from "react";

function Packages() {
  const packages = [
    {
      name: "Basic Kathmandu Tour",
      price: 199,
      desc: "3 Days Kathmandu Valley sightseeing (Durbar Square, Swayambhu, Pashupatinath)",
    },
    {
      name: "Pokhara Escape",
      price: 299,
      desc: "4 Days Pokhara trip with lakes, caves, sunrise view",
    },
    {
      name: "Adventure Trek Package",
      price: 699,
      desc: "Annapurna trekking, hiking, and adventure sports",
    },
    {
      name: "Everest View Package",
      price: 899,
      desc: "Everest scenic flight + mountain viewpoint experience",
    },
    {
      name: "Chitwan Safari Package",
      price: 499,
      desc: "Jungle safari, elephant ride, rhino watching",
    },
    {
      name: "Lumbini Spiritual Tour",
      price: 399,
      desc: "Peaceful Buddhist pilgrimage tour",
    },
    {
      name: "Luxury Nepal Experience",
      price: 1299,
      desc: "5-star hotels, private guide, VIP transport",
    },
    {
      name: "Himalayan Explorer Package",
      price: 999,
      desc: "Mustang + Manang + high mountain adventure",
    },
    {
      name: "Nepal Cultural Tour",
      price: 349,
      desc: "Kathmandu, Bhaktapur, Patan heritage cities",
    },
    {
      name: "Rara Lake Special Trip",
      price: 799,
      desc: "Visit Nepal’s most beautiful remote lake",
    },
    {
      name: "Tea Garden Tour (Ilam)",
      price: 299,
      desc: "Green hills, tea gardens, peaceful nature trip",
    },
    {
      name: "Full Nepal Grand Tour",
      price: 1999,
      desc: "Complete Nepal tour: mountains, cities, jungle, lakes",
    },
  ];

  // 💳 PAYMENT / BOOKING FUNCTION (UPGRADED)
  const bookPackage = (pkg) => {
    const confirmBook = window.confirm(
      `Do you want to book "${pkg.name}" for $${pkg.price}?`
    );

    if (!confirmBook) return;

    // simulate payment redirect
    alert(`Redirecting to payment gateway for ${pkg.name}...`);

    // replace with real payment system later (Khalti / eSewa / Stripe)
    window.open("https://example.com/payment", "_blank");
  };

  return (
    <section id="packages" className="section packages">
      <h2>Tour Packages</h2>

      <div className="cards">
        {packages.map((pkg, index) => (
          <div
            className="card"
            key={index}
            style={{
              padding: "15px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{pkg.name}</h3>

            <h2 style={{ color: "#16a34a" }}>${pkg.price}</h2>

            <p>{pkg.desc}</p>

            <button
              className="btn"
              onClick={() => bookPackage(pkg)}
              style={{
                marginTop: "10px",
                padding: "10px 15px",
                border: "none",
                background: "#0f172a",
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

export default Packages;