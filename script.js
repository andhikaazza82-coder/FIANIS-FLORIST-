// FIANIS FLORIST - Pengaturan website
// GANTI nomor di bawah dengan nomor WhatsApp admin.
// Gunakan kode negara 62 tanpa tanda +, contoh: 6281234567890
const ADMIN_WHATSAPP = "6281234567890";

const packages = {
  intimate: { name: "Paket Intimate", price: 3500000 },
  elegance: { name: "Paket Elegance", price: 6500000 },
  premium: { name: "Paket Premium", price: 10000000 }
};
const cart = {};

const rupiah = value => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(value);

function renderCart() {
  const container = document.getElementById("cartItems");
  const entries = Object.entries(cart);
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0);
  const total = entries.reduce((sum, [id, qty]) => sum + packages[id].price * qty, 0);
  document.getElementById("cartCount").textContent = `${count} item`;
  document.getElementById("cartTotal").textContent = rupiah(total);
  if (!entries.length) {
    container.innerHTML = '<p class="empty-cart">Belum ada paket dipilih. Silakan pilih paket di atas.</p>';
    return;
  }
  container.innerHTML = entries.map(([id, qty]) => `
    <div class="cart-row">
      <span>${packages[id].name} × ${qty}<br><small>${rupiah(packages[id].price * qty)}</small></span>
      <span><button type="button" data-remove="${id}" aria-label="Hapus ${packages[id].name}">Hapus ✕</button></span>
    </div>`).join("");
  container.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      delete cart[button.dataset.remove];
      renderCart();
    });
  });
}

document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.id;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    document.getElementById("pesan").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const entries = Object.entries(cart);
  if (!entries.length) {
    alert("Silakan pilih minimal satu paket terlebih dahulu.");
    document.getElementById("paket").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const date = document.getElementById("eventDate").value;
  const address = document.getElementById("eventAddress").value.trim();
  const notes = document.getElementById("notes").value.trim();
  const total = entries.reduce((sum, [id, qty]) => sum + packages[id].price * qty, 0);
  const orderLines = entries.map(([id, qty]) => `- ${packages[id].name} x ${qty}: ${rupiah(packages[id].price * qty)}`).join("\n");
  const message = `Halo Fianis Florist, saya ingin melakukan pemesanan.%0A%0A` +
    `*DATA PEMESANAN*%0ANama: ${encodeURIComponent(name)}%0ANo. WhatsApp: ${encodeURIComponent(phone)}%0ATanggal acara: ${encodeURIComponent(date)}%0ALokasi: ${encodeURIComponent(address)}%0A%0A*PAKET DIPILIH*%0A${encodeURIComponent(orderLines)}%0A%0A*Subtotal: ${encodeURIComponent(rupiah(total))}*%0ACatatan: ${encodeURIComponent(notes || "-")}%0A%0AMohon informasi ketersediaan tanggal dan cara pembayarannya. Terima kasih.`;
  if (ADMIN_WHATSAPP === "6281234567890") {
    alert("Nomor WhatsApp admin masih contoh. Silakan ganti ADMIN_WHATSAPP di file script.js sebelum menerima pesanan.");
    return;
  }
  window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${message}`, "_blank", "noopener");
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("open");
});
document.querySelectorAll("#navMenu a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("navMenu").classList.remove("open");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("quickWa").href = `https://wa.me/${ADMIN_WHATSAPP}`;
document.getElementById("eventDate").min = new Date().toISOString().split("T")[0];
renderCart();
