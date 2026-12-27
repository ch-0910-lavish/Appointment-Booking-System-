<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QuickBook Appointments</title>
  <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
</head>
<body>
  <main class="container">
    <header><p class="tag">QUICKBOOK</p><h1>Book your appointment</h1><p>Simple online booking for a salon, clinic, tutor, or any local service.</p></header>
    <section class="card">
      <h2>New appointment</h2>
      <form id="booking-form">
        <label>Full name<input id="name" required maxlength="60" placeholder="Your name"></label>
        <label>Phone number<input id="phone" required type="tel" maxlength="20" placeholder="9876543210"></label>
        <label>Service<select id="service"><option>Haircut</option><option>Doctor Consultation</option><option>Tutoring Session</option><option>Home Service</option></select></label>
        <label>Date<input id="date" required type="date"></label>
        <label>Time<select id="time"><option>10:00 AM</option><option>11:00 AM</option><option>12:00 PM</option><option>02:00 PM</option><option>03:00 PM</option><option>04:00 PM</option></select></label>
        <button type="submit">Confirm booking</button>
      </form>
      <p id="message" role="status"></p>
    </section>
    <section class="card"><div class="title-row"><h2>Booked appointments</h2><span id="count">0 bookings</span></div><p id="empty">No bookings yet.</p><ul id="appointment-list"></ul></section>
  </main>
  <script src="{{ url_for('static', filename='script.js') }}"></script>
</body>
</html>
