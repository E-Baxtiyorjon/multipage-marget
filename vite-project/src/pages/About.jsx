export default function About() {
  return (
    <div className="page-content">
      <h2>Biz haqimizda</h2>
      <p>
        Bozorimiz — eng sarxil va sifatli oziq-ovqat mahsulotlarini tezkor yetkazib beruvchi onlayn platforma.
        Bizning maqsadimiz — xaridorlarga har kuni yangi va tabiiy mahsulotlarni qulay narxlarda taqdim etishdir.
      </p>
      <div className="features-grid">
        <div className="feature-card">
          🚀 <h4>Tezkor yetkazish</h4>
          <p>Buyurtmangiz 1 soat ichida eshigingizgacha yetkaziladi.</p>
        </div>
        <div className="feature-card">
          🍎 <h4>Yuqori sifat</h4>
          <p>Faqatgina sertifikatlangan va yangi mahsulotlar.</p>
        </div>
        <div className="feature-card">
          💳 <h4>Qulay to'lov</h4>
          <p>Naqd pul yoki plastik karta orqali to'lov qilish imkoniyati.</p>
        </div>
      </div>
    </div>
  );
}