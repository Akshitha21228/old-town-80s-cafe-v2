import "./Menu.css";

const menuItems = [
  {
    image:
      "https://images.unsplash.com/photo-1510693206972-df098062cb71",
    title: "Egg Specials",
    desc: "Egg Roll, Egg Chat & Chilli Egg Roll Bites",
    price: "From ₹99",
  },
  {
    image:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2",
    title: "Chicken Mini Mains",
    desc: "Chicken Wings, Fried Wings & Cashew Chicken",
    price: "From ₹239",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
    title: "Fresh Salads",
    desc: "Healthy and refreshing salad selections",
    price: "From ₹199",
  },
  {
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4",
    title: "Smoothie Bowls",
    desc: "Strawberry Cream, Chocolate Almond & More",
    price: "From ₹229",
  },
//   {
//     image:
//       "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
//     title: "Desserts",
//     desc: "Brownie, Brownie With Ice Cream & More",
//     price: "From ₹179",
//   },
];

function Menu() {
  return (
    <section className="menu">
      <div className="menu-heading">
        <span>OUR SPECIALTIES</span>

        <h2>Featured Menu</h2>

        <p>
          Fresh ingredients, delicious flavors, and carefully
          crafted dishes made to create memorable dining experiences.
        </p>
      </div>

      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div className="menu-card" key={index}>
            <div className="menu-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="menu-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <h4>{item.price}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;