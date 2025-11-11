// Basic interactivity: mobile nav toggle, contact form validation, year update
document.addEventListener('DOMContentLoaded', function(){
  // year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', function(){
    if(nav){
      nav.classList.toggle('open');
      // simple aria change
      const open = nav.classList.contains('open');
      navToggle.setAttribute('aria-expanded', open);
    }
  });

  // contact form simple validation + fake submit
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name || !email || !message){
        feedback.textContent = 'Mohon lengkapi semua field sebelum mengirim.';
        return;
      }
      // naive email pattern
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailPattern.test(email)){
        feedback.textContent = 'Masukkan alamat email yang valid.';
        return;
      }

      // simulate submit
      feedback.textContent = 'Mengirim...';
      setTimeout(()=>{
        feedback.textContent = 'Terima kasih! Pesan Anda telah kami terima.';
        form.reset();
      }, 900);
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("kontakForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Pesan berhasil dikirim! Kami akan segera menghubungi Anda.");
      form.reset();
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("kontakForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Ambil nilai dari form
    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const telepon = document.getElementById("telepon").value;
    const pesan = document.getElementById("pesan").value;

    // Nomor WhatsApp tujuan (gunakan format internasional tanpa + dan 0 di depan)
    const nomorWA = "6281234567890"; // ganti dengan nomor WA admin kamu

    // Format pesan
    const text = 
`Halo ElektroTech ID 👋
Saya ${nama}.
Email: ${email}
Telepon: ${telepon}

Pesan:
${pesan}`;

    // Buat link WhatsApp
    const url = `https://wa.me/${6287815158823}?text=${encodeURIComponent(text)}`;

    // Arahkan ke WhatsApp
    window.open(url, "_blank");
  });
});


// Efek klik tombol "Baca Selengkapnya"
document.querySelectorAll('.btn-read').forEach(button => {
  button.addEventListener('click', () => {
    alert("Fitur 'Baca Selengkapnya' sedang dalam pengembangan.");
  });
});

// Tahun otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Kirim ke WhatsApp
document.getElementById("careerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const posisi = document.getElementById("posisi").value;
  const pesan = document.getElementById("pesan").value;

  const whatsapp = `https://wa.me/6287815158823?text=Halo%20saya%20${encodeURIComponent(nama)},%20ingin%20melamar%20sebagai%20${encodeURIComponent(posisi)}.%0AEmail:%20${encodeURIComponent(email)}%0APesan:%20${encodeURIComponent(pesan)}`;
  window.open(whatsapp, "_blank");
});