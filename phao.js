function startFireworks(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("Không thể lấy context của canvas!");
    return;
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let particles = [];
  let fireworks = [];

  function createFirework(x, y) {
    const colors = ['#ff0', '#f0f', '#0ff', '#f00', '#0f0', '#00f', '#ffa500', '#ff1493'];
    const particleCount = 50 + Math.random() * 50; // 50-100 hạt
    
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const speed = 2 + Math.random() * 3;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 60 + Math.random() * 60 // 60-120 frames
      });
    }
  }

  function launchFirework() {
    const x = Math.random() * canvas.width;
    const y = canvas.height;
    const targetY = canvas.height * 0.2 + Math.random() * canvas.height * 0.3;
    
    fireworks.push({
      x, y,
      targetY,
      vx: (Math.random() - 0.5) * 2,
      vy: -8 - Math.random() * 4,
      trail: [],
      exploded: false
    });
  }

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Cập nhật pháo hoa đang bay
    fireworks.forEach((fw, i) => {
      fw.trail.push({x: fw.x, y: fw.y});
      if (fw.trail.length > 10) fw.trail.shift();
      
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += 0.1; // gravity
      
      if (fw.y <= fw.targetY && !fw.exploded) {
        createFirework(fw.x, fw.y);
        fw.exploded = true;
        fireworks.splice(i, 1);
      }
      
      // Vẽ đường bay
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      fw.trail.forEach((point, j) => {
        if (j === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();
      
      // Vẽ đầu pháo hoa
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(fw.x, fw.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // Cập nhật hạt pháo hoa
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05; // gravity
      p.alpha = p.life / 120;
      p.life--;
      
      if (p.life <= 0) {
        particles.splice(i, 1);
      } else {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Tạo pháo hoa mới
    if (Math.random() < 0.02) { // Tăng tần suất
      launchFirework();
    }
    
    requestAnimationFrame(update);
  }

  // Bắt đầu với vài quả pháo hoa ngay lập tức
  for (let i = 0; i < 3; i++) {
    setTimeout(() => launchFirework(), i * 500);
  }
  
  update();
}

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('fireworks');
  
  if (!canvas) {
    console.error('Không tìm thấy canvas#fireworks');
    return;
  }
  
  if (typeof startFireworks !== 'function') {
    console.error('Hàm startFireworks không tồn tại');
    return;
  }
  
  // Bắt đầu pháo hoa tự động cho mọi trang
  startFireworks(canvas);
  console.log('Bắt đầu pháo hoa tự động');
  
  // Nếu có giftBtn (trang sinh nhật), thêm tương tác cho button
  const giftBtn = document.getElementById('giftBtn');
  if (giftBtn) {
    giftBtn.addEventListener('click', () => {
      try {
        giftBtn.style.display = 'none';
        const slider = document.querySelector('.slider');
        const hbdText = document.getElementById('hbdText');
        const cake = document.querySelector('.cake');
        const audio = document.getElementById('birthday-audio');
        
        setTimeout(() => {
          hbdText.classList.remove('hidden');
          console.log('Hiển thị chữ chúc mừng');
        }, 0);
        setTimeout(() => {
          slider.classList.remove('hidden');
          console.log('Hiển thị slider');
        }, 200);
        setTimeout(() => {
          cake.classList.remove('hidden');
          console.log('Hiển thị bánh');
        }, 400);

        audio.play().catch((error) => {
          console.error('Lỗi phát nhạc:', error);
          alert('Vui lòng bật âm thanh trên trình duyệt để nghe nhạc sinh nhật!');
        });

        console.log('Mở quà thành công!');
      } catch (error) {
        console.error('Lỗi khi mở quà:', error);
      }
    });
  }
});