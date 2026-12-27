const form = document.getElementById("booking-form");
const list = document.getElementById("appointment-list");
const message = document.getElementById("message");
const empty = document.getElementById("empty");
const count = document.getElementById("count");
const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().slice(0, 10);
dateInput.value = dateInput.min;

function escapeHtml(value) { const element = document.createElement("div"); element.textContent = value; return element.innerHTML; }
async function loadBookings() {
  const response = await fetch("/api/appointments");
  const bookings = await response.json();
  list.innerHTML = "";
  empty.hidden = bookings.length > 0;
  count.textContent = `${bookings.length} booking${bookings.length === 1 ? "" : "s"}`;
  bookings.slice().reverse().forEach(booking => {
    const item = document.createElement("li"); item.className = "booking";
    item.innerHTML = `<div class="booking-info"><strong>${escapeHtml(booking.name)} — ${escapeHtml(booking.service)}</strong><span class="details">${booking.date} at ${booking.time} · ${escapeHtml(booking.phone)}</span></div><button class="cancel" data-id="${booking.id}">Cancel</button>`;
    list.appendChild(item);
  });
}
form.addEventListener("submit", async event => {
  event.preventDefault(); message.textContent = "";
  const payload = {name:name.value, phone:phone.value, service:service.value, date:date.value, time:time.value};
  const response = await fetch("/api/appointments", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  if (!response.ok) { message.textContent = (await response.json()).error; return; }
  form.reset(); dateInput.value = dateInput.min; message.style.color = "#168043"; message.textContent = "Appointment booked successfully!"; loadBookings();
});
list.addEventListener("click", async event => { if (!event.target.classList.contains("cancel")) return; await fetch(`/api/appointments/${event.target.dataset.id}`, {method:"DELETE"}); loadBookings(); });
loadBookings();
