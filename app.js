const WHATSAPP_NUMBER = "201201210976"; // 01201210976 بصيغة دولية

// ============ 30 منتج وهمي ============
const products = [
    // Parquet (10)
    { id: 1, name: "أوك طبيعي كلاسيك", category: "Parquet", material: "خشب أوك طبيعي", price: 350, image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600", description: "خشب أوك طبيعي فاخر يدوم طويلاً.", options: ["مقاوم للماء", "ضمان 10 سنوات"] },
    { id: 2, name: "جوز داكن فاخر", category: "Parquet", material: "خشب جوز طبيعي", price: 480, image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600", description: "خشب جوز فخم بلون داكن أنيق.", options: ["ضمان 10 سنوات", "ضد الخدش"] },
    { id: 3, name: "شيفرون فرنسي", category: "Parquet", material: "خشب طبيعي", price: 520, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600", description: "تصميم شيفرون فرنسي فخم.", options: ["ضمان 10 سنوات"] },
    { id: 4, name: "باركيه كرزي أحمر", category: "Parquet", material: "خشب كرزي", price: 400, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600", description: "لون أحمر دافئ يضيف فخامة.", options: ["مقاوم للماء"] },
    { id: 5, name: "باركيه زان طبيعي", category: "Parquet", material: "خشب زان", price: 380, image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600", description: "خشب زان بلون فاتح هادئ.", options: ["ضد الخدش"] },
    { id: 6, name: "باركيه بينك أوروبي", category: "Parquet", material: "خشب بينك", price: 330, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600", description: "خشب بينك أوروبي عملي.", options: ["مقاوم للماء", "سهل التركيب"] },
    { id: 7, name: "باركيه تيك شرقي", category: "Parquet", material: "خشب تيك", price: 550, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600", description: "خشب تيك فاخر مقاوم للرطوبة.", options: ["مقاوم للماء", "ضمان 10 سنوات"] },
    { id: 8, name: "باركيه ماهوجني", category: "Parquet", material: "خشب ماهوجني", price: 500, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600", description: "خشب ماهوجني بلون غني.", options: ["ضد الخدش"] },
    { id: 9, name: "باركيه قيقب كندي", category: "Parquet", material: "خشب قيقب", price: 360, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600", description: "خشب قيقب كندي فاتح.", options: ["سهل التركيب"] },
    { id: 10, name: "باركيه رمادي عصري", category: "Parquet", material: "خشب طبيعي مصبوغ", price: 390, image: "https://images.unsplash.com/photo-1595514535215-6e4c1c2a2f8b?w=600", description: "لون رمادي عصري.", options: ["مقاوم للماء"] },

    // HDF (7)
    { id: 11, name: "HDF أوك فاتح", category: "HDF", material: "HDF عالي الكثافة", price: 250, image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600", description: "تركيب سهل ومقاوم للخدش.", options: ["ضد الخدش", "سهل التركيب"] },
    { id: 12, name: "HDF جوز داكن", category: "HDF", material: "HDF عالي الكثافة", price: 270, image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600", description: "لون جوز داكن فخم.", options: ["ضد الخدش"] },
    { id: 13, name: "HDF رمادي", category: "HDF", material: "HDF عالي الكثافة", price: 260, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600", description: "رمادي عصري.", options: ["سهل التركيب"] },
    { id: 14, name: "HDF بلوط", category: "HDF", material: "HDF عالي الكثافة", price: 255, image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600", description: "لون بلوط طبيعي.", options: ["ضد الخدش", "مقاوم للماء"] },
    { id: 15, name: "HDF كرزي", category: "HDF", material: "HDF عالي الكثافة", price: 265, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600", description: "لون كرزي دافئ.", options: ["سهل التركيب"] },
    { id: 16, name: "HDF أبيض عصري", category: "HDF", material: "HDF عالي الكثافة", price: 245, image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600", description: "أبيض أنيق للمساحات العصرية.", options: ["ضد الخدش"] },
    { id: 17, name: "HDF بني محروق", category: "HDF", material: "HDF عالي الكثافة", price: 280, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600", description: "لون بني غني.", options: ["مقاوم للماء", "ضد الخدش"] },

    // SPC (7)
    { id: 18, name: "SPC أوك طبيعي", category: "SPC", material: "SPC مقاوم للماء", price: 200, image: "https://images.unsplash.com/photo-1595514535215-6e4c1c2a2f8b?w=600", description: "مقاوم للماء 100% للمطابخ والحمامات.", options: ["مقاوم للماء", "سهل التركيب"] },
    { id: 19, name: "SPC رمادي حديث", category: "SPC", material: "SPC مقاوم للماء", price: 215, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600", description: "رمادي عصري مقاوم للماء.", options: ["مقاوم للماء"] },
    { id: 20, name: "SPC جوز داكن", category: "SPC", material: "SPC مقاوم للماء", price: 230, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600", description: "جوز داكن مقاوم للماء.", options: ["مقاوم للماء", "ضد الخدش"] },
    { id: 21, name: "SPC أبيض رخامي", category: "SPC", material: "SPC مقاوم للماء", price: 240, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600", description: "شكل رخامي أبيض.", options: ["مقاوم للماء"] },
    { id: 22, name: "SPC بلوط فاتح", category: "SPC", material: "SPC مقاوم للماء", price: 210, image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600", description: "بلوط فاتح عملي.", options: ["سهل التركيب"] },
    { id: 23, name: "SPC بني كلاسيك", category: "SPC", material: "SPC مقاوم للماء", price: 220, image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600", description: "بني كلاسيك أنيق.", options: ["مقاوم للماء"] },
    { id: 24, name: "SPC أسود مطفي", category: "SPC", material: "SPC مقاوم للماء", price: 235, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600", description: "أسود مطفي عصري.", options: ["مقاوم للماء", "ضد الخدش"] },

    // Wall (6)
    { id: 25, name: "ديكور حوائط خشبي", category: "Wall", material: "ألواح خشبية", price: 300, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600", description: "ألواح ديكور جداري فخمة.", options: ["سهل التركيب"] },
    { id: 26, name: "ديكور حوائط رمادي", category: "Wall", material: "ألواح خشبية", price: 310, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600", description: "ديكور حوائط رمادي عصري.", options: ["سهل التركيب"] },
    { id: 27, name: "ديكور حوائط أوك", category: "Wall", material: "ألواح خشبية", price: 320, image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600", description: "أوك طبيعي للديكور.", options: ["سهل التركيب"] },
    { id: 28, name: "ديكور حوائط جوز", category: "Wall", material: "ألواح خشبية", price: 330, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600", description: "جوز داكن للديكور.", options: ["سهل التركيب"] },
    { id: 29, name: "ديكور حوائط أبيض", category: "Wall", material: "ألواح خشبية", price: 290, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600", description: "أبيض أنيق.", options: ["سهل التركيب"] },
    { id: 30, name: "ديكور حوائط مودرن", category: "Wall", material: "ألواح خشبية", price: 340, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600", description: "تصميم مودرن فخم.", options: ["سهل التركيب"] }
];

const categories = [
    { key: "Parquet", label: "باركيه طبيعي" },
    { key: "HDF", label: "HDF" },
    { key: "SPC", label: "SPC" },
    { key: "Wall", label: "ديكور حوائط" }
];

const faqs = [
    { q: "إيه الفرق بين HDF و SPC؟", a: "HDF ألواح عالية الكثافة مقاومة للخدش وسهلة التركيب، أما SPC فهو طبقة صلبة مقاومة للماء 100% ومناسبة للمطابخ والحمامات." },
    { q: "أنهي نوع أنسب للمطبخ والحمام؟", a: "SPC هو الأنسب لأنه مقاوم للماء 100% ولا يتأثر بالرطوبة." },
    { q: "التركيب بياخد وقت قد إيه؟", a: "من يوم لـ 3 أيام حسب المساحة ونوع الباركيه." },
    { q: "في ضمان؟", a: "أيوه، ضمان من 5 لـ 10 سنوات حسب النوع." },
    { q: "إزاي أطلب عرض سعر؟", a: "اضغط على زر 'تواصل معنا' في أي مكان، وهيفتح واتساب مباشرة على رقمنا 01201210976." }
];

let activeCategory = "Parquet";

// فتح واتساب على الرقم الجديد 01201210976
function openWhatsApp() {
    const text = encodeURIComponent("مرحباً، عايز أستفسر عن أسعار وتركيب الباركيه من RAYAN.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
}

function scrollToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }
function scrollToId(id) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }

function renderMenu() {
    document.getElementById("category-tabs").innerHTML = categories.map(c => `
    <button class="tab ${activeCategory === c.key ? "active" : ""}" onclick="selectCategory('${c.key}')">${c.label}</button>
  `).join("");

    const filtered = products.filter(p => p.category === activeCategory);
    document.getElementById("products-grid").innerHTML = filtered.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}" />
      <div class="card-body">
        <h4>${p.name}</h4>
        <p style="font-size:13px;color:#777;">${p.material}</p>
        <div class="product-price">${p.price} جنيه / م²</div>
        <div class="product-opts">
          ${(p.options || []).map(o => `<span class="opt-tag">${o}</span>`).join("")}
        </div>
      </div>
    </div>
  `).join("");

    const sel = document.getElementById("calc-type");
    sel.innerHTML = products.map(p => `<option value="${p.price}">${p.name} (${p.price} جنيه/م²)</option>`).join("");
    updateCalc();
}

function selectCategory(key) {
    activeCategory = key;
    renderMenu();
}

function updateCalc() {
    const area = Number(document.getElementById("calc-area").value) || 0;
    const price = Number(document.getElementById("calc-type").value) || 0;
    document.getElementById("calc-result").innerText = `احسب: ${(area * price).toLocaleString()} جنيه`;
}

function renderFaqs() {
    const list = document.getElementById("faq-list");
    list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" onclick="toggleFaq(${i})">
      <div class="faq-question">${f.q} <span>+</span></div>
      <div class="faq-answer">${f.a}</div>
    </div>
  `).join("");
}

function toggleFaq(i) {
    const items = document.querySelectorAll(".faq-item");
    items[i].classList.toggle("open");
}

document.getElementById("year").innerText = new Date().getFullYear();
renderMenu();
renderFaqs();