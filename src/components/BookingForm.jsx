import { useState } from "react";
import DatePicker from "react-datepicker";
import { uk } from "date-fns/locale";
import toast from "react-hot-toast";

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
  const [date, setDate] = useState(null); // Date
  const [comment, setComment] = useState("");

  const today = new Date();

  const onSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return toast.error("Вкажіть ім’я");
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Невалідний email");
    if (!date) return toast.error("Оберіть дату бронювання");

    const payload = {
      camperId: camper?.id ?? null,
      name,
      email,
      date: toISODate(date),
      comment: comment.trim(),
    };

    // Імітація запиту (можна замінити на реальний POST, якщо зʼявиться ендпоінт)
    // toast.promise(Promise.resolve(), { loading: "Надсилаємо…", success: "Бронювання успішне", error: "Помилка" })
    toast.success("Бронювання успішне");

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
            <DatePicker
              selected={date}
              onChange={setDate}
              locale={uk}
              dateFormat="dd.MM.yyyy"
              minDate={today}
              placeholderText="Select a date"
              showPopperArrow
              popperPlacement="bottom-start"
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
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
