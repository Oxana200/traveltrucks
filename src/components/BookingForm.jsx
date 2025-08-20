import { useState } from "react";

// Форма бронювання без POST-запиту: валідація + нотифікація про успіх
export default function BookingForm({ camper }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");

  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  const onSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return alert("Enter your name");
    if (!/^\S+@\S+\.\S+$/.test(email)) return alert("Enter a valid email");
    if (!date) return alert("Choose booking date");

    // Тут можна зробити POST у свій бекенд, але за ТЗ достатньо нотифікації
    alert("Booking successful");
    // очистимо поля
    setName(""); setEmail(""); setDate(""); setComment("");
  };

  return (
    <section>
      <h3>Booking</h3>
      <form onSubmit={onSubmit} noValidate>
        <div>
          <label>
            Name
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </label>
        </div>

        <div>
          <label>
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
        </div>

        <div>
          <label>
            Booking date
            <input
              required
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            Comment
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Optional"
            />
          </label>
        </div>

        <button type="submit">Book</button>
      </form>
    </section>
  );
}
