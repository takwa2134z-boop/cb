// بيانات الوظائف الأولية في قسم تمكين الشباب
let jobsData = [
    { title: "مطور واجهات أمامية (Frontend)", field: "تكنولوجيا المعلومات", location: "طرابلس / عن بعد", desc: "مطلوب مطور لديه خبرة في HTML, CSS, JavaScript لتطوير واجهات المنصة." },
    { title: "مصمم جرافيك ومحتوى مرئي", field: "التصميم والإعلام", location: "عن بعد", desc: "تصميم منشورات وإعلانات خاصة بالمبادرات المجتمعية وتصميم الهويات البصرية." },
    { title: "مدخل بيانات ومنسق مشاريع", field: "إدارة الأعمال", location: "طرابلس", desc: "متابعة وإدخال بيانات المستفيدين والمتطوعين ضمن مبادرة مسار+." }
];

// دالة التنقل بين الصفحات الرئيسية
function switchPage(pageId) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => sec.style.display = 'none');
    
    const target = document.getElementById(pageId);
    if(target) {
        target.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // إغلاق القائمة الجانبية في الهواتف عند الاختيار
    const navUl = document.getElementById('nav-list');
    if(navUl) navUl.classList.remove('active');
}

// تبويبات تمكين الشباب
function switchYouthTab(tabId) {
    const contents = document.querySelectorAll('#youth .sub-section-content');
    contents.forEach(c => c.classList.remove('active-sub'));
    
    const btns = document.querySelectorAll('#youth .sub-nav-tabs .tab-btn');
    btns.forEach(b => b.classList.remove('active'));

    const targetContent = document.getElementById('youth-' + tabId);
    if(targetContent) targetContent.classList.add('active-sub');
    
    event.currentTarget.classList.add('active');
}

// تبويبات التطوع والمساعدة
function switchVolTab(tabId) {
    const contents = document.querySelectorAll('.vol-sub-content');
    contents.forEach(c => c.classList.remove('active-sub'));
    
    const btns = document.querySelectorAll('.vol-tab-btn');
    btns.forEach(b => b.classList.remove('active'));

    const targetContent = document.getElementById('vol-' + tabId);
    if(targetContent) targetContent.classList.add('active-sub');
    
    event.currentTarget.classList.add('active');
}

// عرض الوظائف في لوحة الفرص
function renderJobs() {
    const grid = document.getElementById('jobs-grid');
    if (!grid) return;
    grid.innerHTML = '';
    jobsData.forEach((job, index) => {
        grid.innerHTML += `
            <div class="card-item">
                <h3>${job.title}</h3>
                <p><strong>المجال:</strong> ${job.field}</p>
                <p><strong>الموقع:</strong> ${job.location}</p>
                <p>${job.desc}</p>
                <button class="main-btn btn-youth" style="margin-top:15px; width:100%; padding:8px;" onclick="openApplyModal('${job.title}')">التقديم على الوظيفة</button>
            </div>
        `;
    });
}

// إدارة النوافذ التفاعلية والتقديم
function openApplyModal(jobTitle) {
    const modal = document.getElementById('apply-modal');
    document.getElementById('modal-job-title').innerText = "التقديم على: " + jobTitle;
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('apply-modal').style.display = 'none';
}

// حفظ المهارات والملفات الشخصية
document.getElementById('skill-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('skill-name').value;
    const field = document.getElementById('skill-field').value;
    const tags = document.getElementById('skill-tags').value;
    const city = document.getElementById('skill-city').value;
    
    const savedGrid = document.getElementById('saved-profiles-grid');
    savedGrid.innerHTML += `
        <div class="card-item" style="border: 2px solid var(--primary-green);">
            <h3>${name}</h3>
            <p><strong>المجال:</strong> ${field}</p>
            <p><strong>المهارات:</strong> ${tags}</p>
            <p><strong>المدينة:</strong> ${city}</p>
            <span style="color:var(--primary-green); font-weight:700; font-size:13px;">✓ مسجل كمرشح محترف</span>
        </div>
    `;
    
    document.getElementById('skill-alert').style.display = 'block';
    this.reset();
    setTimeout(() => document.getElementById('skill-alert').style.display = 'none', 4000);
});

// إضافة وظيفة جديدة من قبل الشركات
document.getElementById('job-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('job-title-input').value;
    const field = document.getElementById('job-field-input').value;
    const loc = document.getElementById('job-loc-input').value;
    const desc = document.getElementById('job-desc-input').value;

    jobsData.unshift({ title, field, location: loc, desc });
    renderJobs();

    document.getElementById('job-alert').style.display = 'block';
    this.reset();
    setTimeout(() => document.getElementById('job-alert').style.display = 'none', 4000);
});

// إرسال نموذج المساعدة والتطوع
document.getElementById('help-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('help-alert').style.display = 'block';
    this.reset();
    setTimeout(() => document.getElementById('help-alert').style.display = 'none', 4000);
});

// نسخ رقم التواصل
function copyContactPhone(btn) {
    const card = btn.closest('.donation-card');
    const box = card.querySelector('.contact-box');
    const phone = box.getAttribute('data-phone');
    
    if(!phone || phone.includes('لايقارن') || phone.includes('لاحقاً')) {
        alert('عذراً، رقم التواصل لهذه الجهة غير متوفر حالياً وسيتم إضافته قريباً.');
        return;
    }
    
    navigator.clipboard.writeText(phone);
    alert('تم نسخ رقم التواصل (' + phone + ') بنجاح!');
}

// قسم المسار الديني: الأذكار
const adhkarList = [
    "سبحان الله وبحمده، سبحان الله العظيم.",
    "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهي على كل شيء قدير.",
    "استغفر الله العظيم واتوب إليه.",
    "اللهم صل وسلم على نبينا محمد وعلى آله وصحبه أجمعين.",
    "لاحول ولا قوة إلا بالله العلي العظيم."
];
let currentAdhkarIdx = 0;

function nextAdhkar() {
    currentAdhkarIdx = (currentAdhkarIdx + 1) % adhkarList.length;
    document.getElementById('adhkar-text').innerText = adhkarList[currentAdhkarIdx];
    document.getElementById('adhkar-progress').innerText = `تمت قراءة ${currentAdhkarIdx + 1} من ${adhkarList.length}`;
}

function prevAdhkar() {
    currentAdhkarIdx = (currentAdhkarIdx - 1 + adhkarList.length) % adhkarList.length;
    document.getElementById('adhkar-text').innerText = adhkarList[currentAdhkarIdx];
    document.getElementById('adhkar-progress').innerText = `تمت قراءة ${currentAdhkarIdx + 1} من ${adhkarList.length}`;
}

// السبحة الإلكترونية
let tasbeehCountVal = 0;
function incrementTasbeeh() {
    tasbeehCountVal++;
    document.getElementById('tasbeeh-count').innerText = tasbeehCountVal;
}

function resetTasbeeh() {
    tasbeehCountVal = 0;
    document.getElementById('tasbeeh-count').innerText = tasbeehCountVal;
}

// ربط زر المساجد القريبة بخرائط جوجل باستخدام موقع المستخدم الجغرافي
function openNearbyMosques() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            window.open(`https://www.google.com/maps/search/Mosques/@${lat},${lng},15z`, '_blank');
        }, () => {
            // إذا رفض المستخدم إذن الموقع، افتح البحث العام عن المساجد
            window.open('https://www.google.com/maps/search/مساجد+قريبة', '_blank');
        });
    } else {
        window.open('https://www.google.com/maps/search/مساجد+قريبة', '_blank');
    }
}

// ربط زر مصليات النساء بخرائط جوجل
function openWomenMosques() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            window.open(`https://www.google.com/maps/search/مصلى+نساء/@${lat},${lng},15z`, '_blank');
        }, () => {
            window.open('https://www.google.com/maps/search/مصلى+نساء+قريب', '_blank');
        });
    } else {
        window.open('https://www.google.com/maps/search/مصلى+نساء+قريب', '_blank');
    }
}

// جلب مواقيت الصلاة (توضيحي أو تجريبي متقدم)
function fetchPrayerTimes() {
    document.getElementById('next-prayer-info').innerText = "تم تحديث الموقع بنجاح: طرابلس، ليبيا";
    document.getElementById('countdown-timer').innerText = "01:24:10 (العصر قادمة)";
}

// اتجاه القبلة
function calculateQibla() {
    const resultBox = document.getElementById('qibla-result');
    resultBox.innerText = "اتجاه القبلة: 75 درجة باتجاه الشرق والشمال (مكة المكرمة)";
}

// زر العودة للأعلى
window.onscroll = function() {
    const btn = document.getElementById('back-to-top');
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "flex";
    } else {
        btn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// تفعيل قائمة الهواتف المحمولة (hamburger menu)
document.getElementById('mobile-menu')?.addEventListener('click', function() {
    const navUl = document.getElementById('nav-list');
    navUl.classList.toggle('active');
});

// التشغيل الأولي
window.onload = function() {
    renderJobs();
};