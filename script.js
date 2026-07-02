document.addEventListener('DOMContentLoaded', () => {

    // Reveal main site immediately
    const mainSite = document.getElementById('main-site');
    if (mainSite) {
        mainSite.classList.add('revealed');
        spawnMistParticles();
    }

    /* ====================================================
       2. FLOATING MIST PARTICLES
       ==================================================== */
    function spawnMistParticles() {
        const container = mainSite;
        if (!container) return;
        const particleCount = 15;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            
            const size = Math.random() * 80 + 30;
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            const duration = Math.random() * 15 + 10;
            const delay = Math.random() * 5;
            
            particle.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                left: ${startX}%;
                top: ${startY}%;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(206, 147, 216, 0.06) 0%, transparent 70%);
                pointer-events: none;
                z-index: 0;
                animation: particleFloat ${duration}s ease-in-out ${delay}s infinite;
            `;
            
            container.appendChild(particle);
        }
    }

    // Dynamic style definitions
    const helperStyle = document.createElement('style');
    helperStyle.textContent = `
        @keyframes particleFloat {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
            25% { transform: translate(30px, -40px) scale(1.2); opacity: 0.8; }
            50% { transform: translate(-20px, -60px) scale(0.8); opacity: 0.4; }
            75% { transform: translate(40px, -20px) scale(1.1); opacity: 0.7; }
        }
        
        @keyframes iconWiggle {
            0% { transform: rotate(0deg) scale(1); }
            15% { transform: rotate(-15deg) scale(1.2); }
            30% { transform: rotate(12deg) scale(1.2); }
            45% { transform: rotate(-10deg) scale(1.15); }
            60% { transform: rotate(8deg) scale(1.1); }
            75% { transform: rotate(-4deg) scale(1.05); }
            100% { transform: rotate(0deg) scale(1); }
        }
    `;
    document.head.appendChild(helperStyle);

    /* ====================================================
       3. INTERACTIVE BUBBLE CANVAS (MOUSE TRAIL)
       ==================================================== */
    const bubbleCanvas = document.getElementById('bubble-canvas');
    if (bubbleCanvas) {
        const bCtx = bubbleCanvas.getContext('2d');
        let bubblesArray = [];

        function resizeBubbleCanvas() {
            bubbleCanvas.width = window.innerWidth;
            bubbleCanvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resizeBubbleCanvas);
        resizeBubbleCanvas();

        class Bubble {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.size = Math.random() * 8 + 3;
                this.speedX = (Math.random() - 0.5) * 1.5;
                this.speedY = -Math.random() * 2 - 0.5; // Rise up
                this.color = Math.random() > 0.5 ? 'rgba(206, 147, 216, ' : 'rgba(255, 171, 145, ';
                this.alpha = 1;
                this.decay = Math.random() * 0.015 + 0.005;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.alpha -= this.decay;
                if (this.size > 0.2) this.size -= 0.05;
            }
            draw() {
                bCtx.save();
                bCtx.beginPath();
                bCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                bCtx.fillStyle = this.color + this.alpha + ')';
                bCtx.fill();
                
                bCtx.beginPath();
                bCtx.arc(this.x - this.size * 0.3, this.y - this.size * 0.3, this.size * 0.2, 0, Math.PI * 2);
                bCtx.fillStyle = `rgba(255, 255, 255, ${this.alpha * 0.6})`;
                bCtx.fill();
                bCtx.restore();
            }
        }

        window.addEventListener('mousemove', (e) => {
            if (Math.random() < 0.25) {
                bubblesArray.push(new Bubble(e.clientX, e.clientY));
            }
        });

        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0 && Math.random() < 0.25) {
                bubblesArray.push(new Bubble(e.touches[0].clientX, e.touches[0].clientY));
            }
        });

        function handleBubbles() {
            bCtx.clearRect(0, 0, bubbleCanvas.width, bubbleCanvas.height);
            for (let i = 0; i < bubblesArray.length; i++) {
                bubblesArray[i].update();
                bubblesArray[i].draw();
                if (bubblesArray[i].alpha <= 0 || bubblesArray[i].size <= 0.2) {
                    bubblesArray.splice(i, 1);
                    i--;
                }
            }
            requestAnimationFrame(handleBubbles);
        }
        handleBubbles();
    }

    /* ====================================================
       4. 3D CARD TILT EFFECT
       ==================================================== */
    const cards3d = document.querySelectorAll('.card-3d');
    
    cards3d.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(1deg) rotateY(0deg)';
        });
    });

    /* ====================================================
       5. PORTFOLIO FILTER SYSTEM
       ==================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                item.style.transform = 'scale(0.85) rotateX(5deg)';
                item.style.opacity = '0';

                setTimeout(() => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.transform = 'scale(1) rotateX(0deg)';
                            item.style.opacity = '1';
                        }, 50);
                    } else {
                        item.style.display = 'none';
                    }
                }, 250);
            });
        });
    });

    /* ====================================================
       6. SCROLL SPY (ACTIVE NAV LINKS)
       ==================================================== */
    const sections = document.querySelectorAll('.card-3d, .hero-section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.closest('section')?.getAttribute('id') || '';
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* ====================================================
       7. SCROLL REVEAL
       ==================================================== */
    const revealEls = document.querySelectorAll('.card-3d, .portfolio-item, .contact-card, .platform-icon');

    revealEls.forEach(el => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.7s ease-out, transform 0.7s ease-out';
    });

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.88;
        revealEls.forEach((el, i) => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                const delay = el.classList.contains('platform-icon') ? i * 80 : 0;
                setTimeout(() => {
                    el.style.opacity = '1';
                    if (!el.classList.contains('card-3d')) {
                        el.style.transform = 'translateY(0)';
                    }
                }, delay);
            }
        });
    };

    setTimeout(revealOnScroll, 3600);
    window.addEventListener('scroll', revealOnScroll);

    /* ====================================================
       8. CLICK RIPPLE EFFECT
       ==================================================== */
    document.querySelectorAll('.clickable-section').forEach(el => {
        el.addEventListener('click', function(e) {
            if (e.target.closest('button, a, input, textarea, label')) return;

            const ripple = document.createElement('div');
            ripple.classList.add('ripple-effect');

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

            this.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        });
    });

    /* ====================================================
       9. PLATFORM ICONS WIGGLE ON CLICK
       ==================================================== */
    document.querySelectorAll('.platform-icon').forEach(icon => {
        icon.addEventListener('click', function() {
            this.style.animation = 'none';
            void this.offsetHeight;
            this.style.animation = 'iconWiggle 0.5s ease-in-out';
            setTimeout(() => {
                const cls = Array.from(this.classList).find(c => c.startsWith('bounce-'));
                if (cls) {
                    const delay = (parseInt(cls.replace('bounce-', '')) - 1) * 0.3;
                    this.style.animation = `iconBounce 3s ease-in-out infinite`;
                    this.style.animationDelay = delay + 's';
                }
            }, 600);
        });
    });

    /* ====================================================
       10. MARQUEE SPEED UP ON HOVER
       ==================================================== */
    document.querySelectorAll('.marquee-ribbon').forEach(ribbon => {
        ribbon.addEventListener('mouseenter', () => {
            ribbon.querySelector('.marquee-track').style.animationDuration = '8s';
        });
        ribbon.addEventListener('mouseleave', () => {
            const track = ribbon.querySelector('.marquee-track');
            track.style.animationDuration = track.classList.contains('marquee-reverse') ? '20s' : '25s';
        });
    });
});

/* ====================================================
   11. EDITABLE POSITION
   ==================================================== */
function toggleEditPosition() {
    const form = document.getElementById('edit-position-form');
    const titleEl = document.getElementById('job-title');
    const inputEl = document.getElementById('job-title-input');

    form.style.display = 'block';
    inputEl.value = titleEl.textContent.trim();
    inputEl.focus();
    inputEl.select();

    form.style.opacity = '0';
    form.style.transform = 'translateY(-8px)';
    form.style.transition = 'all 0.3s ease-out';
    setTimeout(() => {
        form.style.opacity = '1';
        form.style.transform = 'translateY(0)';
    }, 10);
}

function savePosition() {
    const inputEl = document.getElementById('job-title-input');
    const titleEl = document.getElementById('job-title');
    const printTitleEl = document.getElementById('print-job-title');
    const form = document.getElementById('edit-position-form');

    const newTitle = inputEl.value.trim();
    if (newTitle) {
        titleEl.textContent = newTitle;
        if (printTitleEl) printTitleEl.textContent = newTitle;
        
        // Save to LocalStorage
        localStorage.setItem('userJobTitle', newTitle);
        
        titleEl.style.transition = 'all 0.3s ease';
        titleEl.style.background = 'linear-gradient(90deg, rgba(206,147,216,0.2) 0%, transparent 100%)';
        titleEl.style.padding = '2px 8px';
        titleEl.style.borderRadius = '6px';
        setTimeout(() => {
            titleEl.style.background = 'transparent';
            titleEl.style.padding = '0';
        }, 1500);
    }

    form.style.opacity = '0';
    form.style.transform = 'translateY(-8px)';
    setTimeout(() => { form.style.display = 'none'; }, 300);
}

function cancelEditPosition() {
    const form = document.getElementById('edit-position-form');
    form.style.opacity = '0';
    form.style.transform = 'translateY(-8px)';
    setTimeout(() => { form.style.display = 'none'; }, 300);
}

/* ====================================================
   12. EDITABLE BIO
   ==================================================== */
function toggleEditBio() {
    const form = document.getElementById('edit-bio-form');
    const bioEl = document.getElementById('job-bio');
    const textarea = document.getElementById('job-bio-input');

    form.style.display = 'block';
    textarea.value = bioEl.textContent.replace(/\s+/g, ' ').trim();
    textarea.focus();
}

function saveBio() {
    const form = document.getElementById('edit-bio-form');
    const bioEl = document.getElementById('job-bio');
    const textarea = document.getElementById('job-bio-input');

    const newBio = textarea.value.trim();
    if (newBio) {
        bioEl.textContent = newBio;
        // Save to LocalStorage
        localStorage.setItem('userJobBio', newBio);
    }
    form.style.display = 'none';
}

function cancelEditBio() {
    const form = document.getElementById('edit-bio-form');
    form.style.display = 'none';
}

/* ====================================================
   12b. EDITABLE OBJECTIVE
   ==================================================== */
function toggleEditObjective() {
    const form = document.getElementById('edit-objective-form');
    const objEl = document.getElementById('objective-text');
    const textarea = document.getElementById('objective-input');

    form.style.display = 'block';
    textarea.value = objEl.textContent.replace(/\s+/g, ' ').trim();
    textarea.focus();
}

function saveObjective() {
    const form = document.getElementById('edit-objective-form');
    const objEl = document.getElementById('objective-text');
    const textarea = document.getElementById('objective-input');

    const newObj = textarea.value.trim();
    if (newObj) {
        objEl.textContent = newObj;
        localStorage.setItem('userObjective', newObj);
    }
    form.style.display = 'none';
}

function cancelEditObjective() {
    const form = document.getElementById('edit-objective-form');
    form.style.display = 'none';
}

/* ====================================================
   13. AVATAR PHOTO PREVIEW & UPLOAD
   ==================================================== */
function previewAvatar(event) {
    const reader = new FileReader();
    reader.onload = function() {
        const output = document.getElementById('user-avatar');
        output.src = reader.result;
        localStorage.setItem('userAvatarImage', reader.result);
    };
    reader.readAsDataURL(event.target.files[0]);
}

// Load saved data from local storage on load
window.addEventListener('load', () => {
    // 1. Avatar
    const savedImage = localStorage.getItem('userAvatarImage');
    if (savedImage) {
        const output = document.getElementById('user-avatar');
        if (output) output.src = savedImage;
    }
    // 2. Job Title
    const savedTitle = localStorage.getItem('userJobTitle');
    if (savedTitle) {
        const titleEl = document.getElementById('job-title');
        const printTitleEl = document.getElementById('print-job-title');
        if (titleEl) titleEl.textContent = savedTitle;
        if (printTitleEl) printTitleEl.textContent = savedTitle;
    }
    // 3. Biography
    const savedBio = localStorage.getItem('userJobBio');
    if (savedBio) {
        const bioEl = document.getElementById('job-bio');
        if (bioEl) bioEl.textContent = savedBio;
    }
    // 4. Objective
    const savedObj = localStorage.getItem('userObjective');
    if (savedObj) {
        const objEl = document.getElementById('objective-text');
        if (objEl) objEl.textContent = savedObj;
    }
});

/* ====================================================
   14. PROJECTS MODALS SYSTEM
   ==================================================== */
const projectDetailsData = {
  'lilyfresh': {
    title: 'TikTok Ads GMV - Muối LilyFresh',
    tag: 'Đang học & thực hành',
    sections: [
      {
        heading: 'Mục tiêu & Quy trình',
        text: 'Thực hành các chiến dịch tối ưu doanh số trực tiếp trên TikTok Shop cho nhãn hàng Muối vệ sinh phụ nữ LilyFresh Việt Nam dưới dạng học hỏi và tích lũy kỹ năng trực chiến.'
      },
      {
        heading: 'Sản xuất nội dung Video',
        text: 'Lấy các sản phẩm video chất lượng do đội booking gửi về tiến hành cắt ghép, biên tập. Trực tiếp tự quay thêm các video mở hộp (unbox) sản phẩm thực tế của bản thân để lồng ghép. Đảm bảo sản lượng duy trì đều đặn <b>3 video hoàn thiện mỗi ngày</b> đăng lên kênh.'
      },
      {
        heading: 'Vận hành quảng cáo (Ads Camp)',
        text: 'Thực hiện phân phối các video tự sản xuất vào các camp quảng cáo. Theo dõi các báo cáo và chỉ số hiệu quả quảng cáo để tăng giảm ngân sách, hiệu chỉnh ROI (tỷ suất hoàn vốn đầu tư) linh hoạt tùy thuộc vào hiệu suất thực tế hàng ngày.'
      },
      {
        heading: 'Hoạt động bổ trợ',
        text: 'Tiếp nhận thêm các sản phẩm video chất lượng khác của các anh chị đi trước trong công ty để đăng tải lên kênh phục vụ tối ưu hóa hiệu quả tiếp thị.'
      }
    ]
  },
  'tiktok-us': {
    title: 'TikTok Shop US POD (Print on Demand)',
    tag: 'Part-time E-commerce',
    sections: [
      {
        heading: 'Nghiên cứu sản phẩm (Trend Research)',
        text: 'Tìm kiếm ý tưởng và mẫu áo thun (T-shirt) đang bán chạy, thịnh hành trên sàn Etsy Mỹ. Ứng dụng công cụ <b>HeyEtsy</b> hỗ trợ để lọc và chọn các dòng sản phẩm "áo sạch" (sản phẩm không vi phạm bản quyền thương hiệu lớn) tập trung vào chủ đề các mùa lễ hội cuối năm lớn tại Mỹ như Halloween và Giáng sinh (Christmas).'
      },
      {
        heading: 'Listing & Tối ưu hóa hình ảnh',
        text: 'Chụp và lấy ảnh tìm kiếm làm tham chiếu (các thiết kế meme, text vui nhộn như: "This Shirt Cost Me 50,000$", "Don\'t Ask Me How Much This Shirt Costs..."). Chỉnh sửa nhẹ nhàng lại hình ảnh mock-up để bắt mắt hơn và thực hiện list sản phẩm bán trên sàn TikTok Shop US.'
      },
      {
        heading: 'Xử lý đơn hàng (Fulfillment)',
        text: 'Khi có đơn hàng phát sinh, phối hợp làm việc với đơn vị fulfillment để đi đơn hàng kịp tiến độ tracking. Đồng thời phối hợp với Designer trong team thiết kế file in (print file) gửi cho nhà sản xuất in ấn đi đơn.'
      }
    ]
  },
  'luda-plan': {
    title: 'Lập kế hoạch Content T3-CCA',
    tag: 'Thực tập sinh Marketing',
    sections: [
      {
        heading: 'Lập kế hoạch chi tiết',
        text: 'Tham gia thực tập tại doanh nghiệp, cùng phòng ban xây dựng và quy hoạch chi tiết Content Plan hàng tháng cho cả hai nền tảng Facebook và TikTok.'
      },
      {
        heading: 'Bảng kế hoạch chi tiết đa kênh',
        text: 'Quy hoạch nội dung chi tiết dưới dạng bảng tính chuyên nghiệp phân chia rõ ràng: Số thứ tự (STT), Phân loại content (TH + SP, Dự án/KH, Kiến thức, Bán hàng), Đường dẫn source kịch bản chi tiết, Nội dung bài viết cụ thể và Hình thức hiển thị (Hình ảnh/Video).'
      },
      {
        heading: 'Sản phẩm truyền thông cốt lõi',
        text: 'Thiết lập nội dung tập trung xoay quanh 3 dòng sản phẩm cốt lõi của thương hiệu: <b>Phụ kiện Tesla</b> (giải pháp ôn định hệ cửa nhôm), <b>Keo Hualv</b> (luôn sẵn kho, giao hàng ngay trong ngày) và dòng sản phẩm <b>Gioăng EPDM</b>.'
      },
      {
        heading: 'Điều phối nhân sự',
        text: 'Phân chia nhiệm vụ thực hiện và phân bổ deadline chi tiết, rõ ràng cho từng thành viên trong team phụ trách (Hà, Thanh, Tâm).'
      }
    ]
  },
  'asuka': {
    title: 'TikTok Du học Asuka Việt Nam',
    tag: 'Xây dựng thương hiệu tuyển sinh',
    sections: [
      {
        heading: 'Xây dựng nội dung',
        text: 'Trực tiếp đảm nhiệm khâu lên kịch bản, quay và dựng các video ngắn giới thiệu thông tin du học Nhật Bản, định hướng việc làm và chuỗi bài giảng chia sẻ ngữ pháp tiếng Hàn cơ bản cho học sinh.'
      },
      {
        heading: 'Kết quả đạt được',
        text: 'Đẩy mạnh tương tác, bắt trend nhạc và hiệu ứng tối ưu, xây dựng kênh đạt mốc <b>812 followers</b> chỉ trong thời gian ngắn hoạt động.'
      },
      {
        heading: 'Trạng thái dự án',
        text: 'Dự án đang trong quá trình phát triển nội dung tuyển sinh và tăng trưởng tốt thì buộc phải dừng lại dang dở do công ty giải thể đột ngột.'
      }
    ]
  }
};

function openProjectModal(projectId) {
  const modal = document.getElementById('project-modal');
  const detailsContainer = document.getElementById('modal-project-details');
  const data = projectDetailsData[projectId];
  
  if (!data) return;

  let sectionsHtml = '';
  data.sections.forEach(sec => {
    sectionsHtml += `
      <div class="modal-body-section">
        <h4>${sec.heading}</h4>
        <p>${sec.text}</p>
      </div>
    `;
  });

  detailsContainer.innerHTML = `
    <div class="modal-header">
      <h2>${data.title}</h2>
      <span class="tag">${data.tag}</span>
    </div>
    <div class="modal-body">
      ${sectionsHtml}
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal(event) {
  const modal = document.getElementById('project-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

