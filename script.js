// Hamburger Menu untuk Mobile
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Tutup menu saat link diklik (di HP)
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


// Navbar berubah warna saat discroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = '#ffffff'; // Solid White
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.background = '#ffffff'; // Solid White
        navbar.style.boxShadow = 'none';
        navbar.style.padding = '15px 0';
    }
});


// Scroll Reveal Animation (Efek muncul saat discroll)
function reveal() {
    var reveals = document.querySelectorAll(".scroll-reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);

// Panggil sekali saat loading biar elemen atas langsung muncul
reveal();

// Tambahin CSS khusus buat animasi revealnya di sini lewat JS
const style = document.createElement('style');
style.innerHTML = `
    .scroll-reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    .scroll-reveal.active {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

/* ----- FILTER DESTINASI ----- */
const filterBtns = document.querySelectorAll('.filter-btn');
const destinationItems = document.querySelectorAll('.destination-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Hapus active class dari semua button
        filterBtns.forEach(b => b.classList.remove('active'));
        // Tambah active ke yang diklik
        btn.classList.add('active');
        
        // Update style button biar kelihatan mana yang aktif
        filterBtns.forEach(b => {
             if(b.classList.contains('active')) {
                 b.style.background = 'var(--accent)';
                 b.style.color = '#fff';
             } else {
                 b.style.background = 'transparent';
                 b.style.color = 'var(--accent)';
             }
        });

        const filterValue = btn.getAttribute('data-filter');

        destinationItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                // Animasi kecil biar smooth
                item.style.opacity = '0';
                setTimeout(() => item.style.opacity = '1', 50);
            } else {
                item.style.display = 'none';
            }
        });
    });
});

/* ----- MODAL DETAIL ----- */
// Buat element modal di body
const modal = document.createElement('div');
modal.id = 'detailModal';
modal.style.cssText = `
    display: none; 
    position: fixed; 
    z-index: 2000; 
    left: 0; top: 0; 
    width: 100%; height: 100%; 
    background-color: rgba(0,0,0,0.6); 
    align-items: center; 
    justify-content: center;
`;
modal.innerHTML = `
    <div style="background: #fff; padding: 30px; border-radius: 12px; width: 90%; max-width: 500px; text-align: center; position: relative;">
        <span id="closeModal" style="position: absolute; top: 10px; right: 20px; font-size: 28px; cursor: pointer; color: #999;">&times;</span>
        <h3 id="modalTitle" style="color: var(--accent); margin-bottom: 15px;">Judul</h3>
        <p id="modalDesc" style="color: #555; line-height: 1.6;">Deskripsi</p>
        <button onclick="document.getElementById('detailModal').style.display='none'" class="btn btn-primary" style="margin-top: 20px;">Tutup</button>
    </div>
`;
document.body.appendChild(modal);

// Fungsi dipanggil dari HTML
window.showDetail = function(title, desc) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('detailModal').style.display = 'flex';
}

document.getElementById('closeModal').onclick = function() {
    document.getElementById('detailModal').style.display = 'none';
}

// Tutup modal kalau klik di luar kotak
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


// Hilangkan Preloader saat web selesai loading
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});