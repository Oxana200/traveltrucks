import { useState } from "react";
import DatePicker from "react-datepicker";
import { uk } from "date-fns/locale";

// Хелпер для ISO-подання дати (YYYY-MM-DD)
const toISODate = (d) => {
  if (!(d instanceof Date)) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export default function BookingForm({ camper }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(null); // <-- тепер Date, не рядок
  const [comment, setComment] = useState("");

  const today = new Date();

  const onSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return alert("Enter your name");
    if (!/^\S+@\S+\.\S+$/.test(email)) return alert("Enter a valid email");
    if (!date) return alert("Choose booking date");

    // Тут можна зробити POST. Зараз — лише нотифікація для ТЗ.
    const payload = {
      camperId: camper?.id ?? null,
      name,
      email,
      date: toISODate(date),
      comment: comment.trim(),
    };
    // console.log("Booking payload:", payload);
    alert("Booking successful");

    // Очистка
    setName("");
    setEmail("");
    setDate(null);
    setComment("");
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
            {/* react-datepicker */}
            <DatePicker
              selected={date}
              onChange={setDate}
              locale={uk}                 // українські назви місяців/днів
              dateFormat="dd.MM.yyyy"     // формат у інпуті
              minDate={today}             // не дозволяємо минулі дні
              placeholderText="Select a date"
              showPopperArrow
              popperPlacement="bottom-start"
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              // щоб інпут не дозволяв вільний текст — за бажанням:
              // customInput={<input readOnly />}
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
