import React from "react";
import "./GuestLove.css";

const reviews = [
  {
    name: "Anusha Nelavar",
    role: "Local Guide · 78 reviews · 52 photos",
    time: "5 months ago",
    rating: 5,
    text: "Old Town Cafe truly deserves a 5-star rating for its amazing ambiance and overall experience. The café has a warm, cozy vibe that makes it perfect for relaxing with friends or spending some quiet time. The food is delicious and well-presented, with great flavors that leave you satisfied. The staff is polite, friendly, and attentive.",
  },
  {
    name: "Ramya Podicheti",
    role: "Local Guide · 30 reviews · 10 photos",
    time: "8 months ago",
    rating: 5,
    text: "Cozy place to spend quality time and the food is good and comforting. Loved the Paneer butterfly, Cold Coffee, Pizza in a bowl and Iced Latte.",
  },
  {
    name: "Sai Prakash BVC",
    role: "Local Guide · 34 reviews · 109 photos",
    time: "10 months ago",
    rating: 5,
    text: "This place gives a cozy homely vibe. Board games, books, innovative food like jar pizzas and Nutella shake make it special. Perfect for dates or group outings.",
  },
  {
    name: "Isha Kappaganthu",
    role: "Customer",
    time: "1 year ago",
    rating: 4,
    text: "The aesthetics of this place is really cute. Food and drinks are good with many options. Some items are slightly overpriced but overall a great experience.",
  },
  {
    name: "Divya Sree Sayam",
    role: "Customer",
    time: "2 months ago",
    rating: 5,
    text: "Calm place, not crowded, feels like home. Food and service are top notch. They even have a projector for matches. Must visit place.",
  },
];

function Stars({ rating }) {
  return (
    <div className="stars">
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </div>
  );
}

export default function GuestLove() {
  return (
    <section className="guest-section">
      <h2 className="title">Guest Love</h2>
      <p className="subtitle">What people are saying</p>

      <div className="review-grid">
        {reviews.map((r, index) => (
          <div className="review-card" key={index}>
            <div className="review-header">
              <div>
                <h3>{r.name}</h3>
                <p className="meta">{r.role}</p>
              </div>
              <span className="time">{r.time}</span>
            </div>

            <Stars rating={r.rating} />

            <p className="review-text">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}