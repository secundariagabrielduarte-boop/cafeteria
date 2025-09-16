"use client";

import "./Hero.css"; 

export function Hero() {


  return (
    <section className="hero-section">
      <div className="hero-text">
        <h1 className="hero-title">BEM-VINDOS a</h1>
        <h2 className="hero-subtitle">Oficina do Café</h2>
        <p className="hero-phrase">
          Nada como um café para animar o dia!
        </p>
        <p className="hero-description">
          Nossos cafés e quitutes são preparados com grãos selecionados,
           cuidado artesanal e aquele sabor único que transforma cada gole e mordida em um momento especial.
        </p>
      </div>

      <div className="custom-image-container">
        <img src="/bolo.png" alt="bolo" />
      </div>
    </section>
  );
}
