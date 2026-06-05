import React from "react";

function Gallery() {
  const images = [
    {
      name: "Kathmandu",
      image:
        "https://thetravelbible.com/wp-content/uploads/2023/01/top-UNESCO-world-heritage-sites-kathmandu-valley.jpg",
    },
    {
      name: "Pokhara",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.Z91zeBBEhTJhRJS5TUlzbQHaFP",
    },
    {
      name: "Mount Everest",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.s1CAr5eVwP8dQbhWhiWvpQHaEK",
    },
    {
      name: "Chitwan National Park",
      image:
        "https://thrillingtravel.in/wp-content/uploads/2018/12/One-horned-Rhino_Chitwan-National-Park.jpg",
    },
    {
      name: "Lumbini",
      image:
        "https://cdn.kimkim.com/files/a/article_images/images/e8ec67f6bc9ab8f8e4f1ac868992e5eb773d216b/big-8fb97ea8663986559702dcfcd4dd51f8.jpg",
    },
    {
      name: "Janakpur",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.-Gg8fXT2tii7Nai-KhqoRgHaEO",
    },
    {
      name: "Rara Lake",
      image:
        "https://businesshaunt.com/wp-content/uploads/2023/10/Rara-Lake-760x380.jpg",
    },
    {
      name: "Mustang",
      image:
        "https://media.istockphoto.com/id/925353592/photo/indus-valley-in-ladakh-northern-india-seen-from-stakna-gompa.jpg",
    },
{
  name: "Ilam",
  image:
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
},
    {
      name: "Bandipur",
      image:
        "https://www.holidaynepal.com/nepal/images/bandipur-village.jpg",
    },
    {
      name: "Nagarkot",
      image:
        "https://www.relaxgetaways.com/uploads/img/nagarkot-hiking-with-sunrise-1.jpeg",
    },
    {
      name: "Gosaikunda",
      image:
        "https://sp-ao.shortpixel.ai/client/q_lossless,ret_img,w_768/https://www.insidehimalayas.com/wp-content/uploads/2019/07/Gosaikunda-2.jpg",
    },
  ];

  return (
    <section id="gallery" className="section">
      <h2>Gallery of Nepal</h2>

      <div
        className="cards"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
        }}
      >
        {images.map((item, index) => (
          <div
            className="card"
            key={index}
            style={{
              overflow: "hidden",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              cursor: "pointer",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.target.style.transform = "scale(1)")
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;