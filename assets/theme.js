/* ==========================================================================
   RITE — Theme CSS v2
   Estética fluida, entrelinha reduzida, arredondamento máx ~35% (exceto
   o círculo, que é elemento gráfico intencional da marca).
   ========================================================================== */

:root {
  --color-yellow: #FFC600;
  --color-black: #2D2A26;
  --color-white: #FFFFFF;
  --color-cream: #FBFAF8;
  --color-gray: #706C66;

  --font-heading: 'Gloock', Georgia, serif;
  --font-body: 'Poppins', -apple-system, sans-serif;

  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 22px;
  --radius-button: 14px; /* rounded, não pill — respeita o cap de ~35% da altura do botão */

  --container-max: 1280px;
  --space-1: 8px;
  --space-2: 14px;
  --space-3: 20px;
  --space-4: 32px;
  --space-5: 44px;
  --space-6: 56px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; overflow-x: hidden; }

body {
  margin: 0;
  overflow-x: hidden;
  font-family: var(--font-body);
  color: var(--color-black);
  background: var(--color-white);
  line-height: 1.35; /* entrelinha reduzida */
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, .font-heading {
  font-family: var(--font-heading);
  font-weight: 400;
  margin: 0;
  line-height: 1.08;
}

p { margin: 0; line-height: 1.45; }
a { color: inherit; text-decoration: none; }
img, video { max-width: 100%; display: block; }

.container { max-width: var(--container-max); margin: 0 auto; padding: 0 var(--space-3); }

a:focus-visible, button:focus-visible, input:focus-visible { outline: 2px solid var(--color-black); outline-offset: 2px; }

/* ---------- Acessibilidade: esconde visualmente, mantém pra teclado/leitor de tela ---------- */
.visually-hidden {
  position: absolute !important;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.skip-to-content:focus {
  position: fixed;
  top: 8px; left: 8px;
  width: auto; height: auto;
  padding: 12px 20px;
  margin: 0;
  clip: auto;
  overflow: visible;
  white-space: normal;
  background: var(--color-black);
  color: var(--color-white);
  border-radius: var(--radius-sm);
  z-index: 999;
  font-size: 13px;
}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

/* ---------- Botões (arredondamento capado, sem pill) ---------- */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  font-family: var(--font-body); font-weight: 500; font-size: 12px; letter-spacing: 0.02em;
  padding: 12px 24px; border-radius: var(--radius-button);
  border: 1.5px solid var(--color-black); cursor: pointer;
  transition: transform .15s ease, background .15s ease, color .15s ease;
  white-space: nowrap;
}
.btn:hover { transform: translateY(-1px); }
@media (max-width: 480px) {
  .btn { white-space: normal; text-align: center; max-width: 100%; }
}
.btn--primary { background: var(--color-black); color: var(--color-white); border-color: var(--color-black); }
.btn--primary:hover { background: #1c1a17; }
.btn--accent { background: var(--color-yellow); color: var(--color-black); border-color: var(--color-yellow); }
.btn--accent:hover { background: #e6b200; }
.btn--outline { background: transparent; color: var(--color-black); border-color: var(--color-black); }
.btn--outline:hover { background: var(--color-black); color: var(--color-white); }
.btn--full { width: 100%; }

/* ---------- Barra de aviso — rolante ---------- */
.announcement-bar { background: var(--color-black); color: var(--color-white); font-size: 12px; letter-spacing: 0.04em; text-transform: uppercase; padding: 8px 0; overflow: hidden; }
.announcement-bar__track { display: flex; gap: 64px; white-space: nowrap; width: max-content; animation: rite-scroll 22s linear infinite; }
@keyframes rite-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* ---------- Header — minimalista, menu em minúsculas ---------- */
.site-header { position: sticky; top: 0; z-index: 50; background: var(--color-white); border-bottom: 1px solid rgba(45,42,38,0.08); }
.site-header__inner { display: flex; align-items: center; justify-content: space-between; padding: 16px var(--space-3); gap: var(--space-3); }
.site-header__logo { font-family: var(--font-heading); font-size: 26px; color: var(--color-black); text-transform: lowercase; }
.site-header__nav { display: flex; gap: var(--space-3); list-style: none; margin: 0; padding: 0; }
.site-header__nav a { font-size: 13px; font-weight: 500; text-transform: lowercase; letter-spacing: 0.02em; }
.site-header__nav a:hover { color: var(--color-yellow); filter: brightness(0.85); }
.site-header__icons { display: flex; align-items: center; gap: var(--space-2); }
.site-header__icons button, .site-header__icons a { background: none; border: none; cursor: pointer; position: relative; color: var(--color-black); display: flex; }
.cart-count { position: absolute; top: -6px; right: -8px; background: var(--color-yellow); color: var(--color-black); font-size: 10px; font-weight: 700; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.site-header__mobile-toggle { display: none; background: none; border: none; cursor: pointer; color: var(--color-black); }
@media (max-width: 900px) {
  .site-header__nav { display: none; }
  .site-header__mobile-toggle { display: block; }
  .site-header__nav.is-open {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    gap: 0;
    background: var(--color-white);
    border-top: 1px solid rgba(45,42,38,0.08);
    border-bottom: 1px solid rgba(45,42,38,0.08);
    padding: 8px 0;
    max-height: calc(100vh - 100%);
    overflow-y: auto;
  }
  .site-header__nav.is-open li { width: 100%; }
  .site-header__nav.is-open a {
    display: block;
    padding: 16px 24px;
    font-size: 15px;
    border-bottom: 1px solid rgba(45,42,38,0.06);
  }
}

/* ---------- Hero — imagem OU vídeo, com movimento sutil ---------- */
.hero { position: relative; overflow: hidden; aspect-ratio: 2.67/1; background: var(--color-black); }

/* ---------- Carrossel do hero (múltiplos banners) ---------- */
.hero__slides { position: absolute; inset: 0; }
.hero__slide {
  position: absolute; inset: 0; display: flex; align-items: center;
  opacity: 0; visibility: hidden; z-index: 0; transition: opacity .6s ease;
  pointer-events: none;
}
.hero__slide.is-active { opacity: 1; visibility: visible; z-index: 1; pointer-events: auto; }

.hero__arrow {
  position: absolute; top: 50%; transform: translateY(-50%); z-index: 4;
  width: 40px; height: 40px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.4);
  background: rgba(45,42,38,0.3); color: var(--color-white);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  transition: background .15s ease, border-color .15s ease;
}
.hero__arrow:hover { background: rgba(45,42,38,0.6); border-color: var(--color-white); }
.hero__arrow--prev { left: var(--space-3); }
.hero__arrow--next { right: var(--space-3); }
@media (max-width: 700px) { .hero__arrow { width: 34px; height: 34px; } }

.hero__dots { position: absolute; bottom: var(--space-3); left: 50%; transform: translateX(-50%); z-index: 4; display: flex; gap: 8px; }
.hero__dot {
  width: 28px; height: 28px; border-radius: 50%; border: none; background: transparent;
  cursor: pointer; position: relative; padding: 0;
}
.hero__dot::before {
  content: ""; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,0.4);
  transition: background .15s ease, transform .15s ease;
}
.hero__dot.is-active::before { background: var(--color-white); transform: translate(-50%, -50%) scale(1.3); }
.hero__media { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; z-index: 1; }
.hero__slide.is-image-only { background: var(--color-black); }
.hero__ready-link { position: absolute; inset: 0; z-index: 3; }
@keyframes rite-kenburns { from { transform: scale(1); } to { transform: scale(1.08); } }
.hero__overlay { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(45,42,38,0.62), rgba(45,42,38,0.22)); z-index: 2; }
.hero__circle { position: absolute; right: -100px; top: 50%; transform: translateY(-50%); width: 420px; height: 420px; border-radius: 50%; background: rgba(255,198,0,0.18); z-index: 2; pointer-events: none; }
@media (max-width: 700px) { .hero { aspect-ratio: 4/5; } .hero__circle { display: none; } .hero__arrow { display: none; } }

/* ---------- Faixa rolante de dizeres ---------- */
.press-bar { background: var(--color-yellow); overflow: hidden; padding: 14px 0; }
.press-bar__track { display: flex; gap: var(--space-5); white-space: nowrap; font-family: var(--font-heading); font-size: 18px; color: var(--color-black); animation: rite-scroll 28s linear infinite; width: max-content; }

/* ---------- Section genérica ---------- */
.section { padding: var(--space-6) 0; }
.split-banner-section { background: var(--color-yellow); padding: 48px 0; }
.section__heading { text-align: center; font-size: clamp(22px, 3.2vw, 32px); letter-spacing: 0.01em; margin-bottom: var(--space-4); }

/* ---------- Grid de produtos ---------- */
.product-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-3); }
@media (max-width: 900px) { .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.product-card { display: flex; flex-direction: column; gap: 8px; }
.product-card__link { display: flex; flex-direction: column; gap: 8px; color: inherit; text-decoration: none; }
.product-card__add-form { display: block; }
.product-card__image-wrap { position: relative; background: var(--color-cream); border-radius: var(--radius-md); overflow: hidden; aspect-ratio: 1; display: flex; align-items: center; justify-content: center; }
.product-card__image-wrap img { width: 100%; height: 100%; object-fit: cover; }
.product-card__badge { position: absolute; top: 10px; left: 10px; background: var(--color-black); color: var(--color-white); font-size: 10px; font-weight: 700; text-transform: uppercase; padding: 4px 9px; border-radius: var(--radius-sm); }
.product-card__badge--accent { background: var(--color-yellow); color: var(--color-black); }
.product-card__badge--soldout { background: var(--color-gray); color: var(--color-white); }
.product-card--soldout .product-card__image-wrap img { opacity: 0.5; }
.product-card__placeholder { width: 60%; height: 60%; background: repeating-linear-gradient(45deg, rgba(45,42,38,0.06), rgba(45,42,38,0.06) 10px, transparent 10px, transparent 20px); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-size: 12px; color: var(--color-gray); text-align: center; padding: var(--space-2); }
.product-card__title { font-size: 14px; font-weight: 600; margin-top: 2px; }
.product-card__price s { color: var(--color-gray); margin-right: 6px; }

/* ---------- Grid/card compacto (ex: "você também vai gostar") ---------- */
.product-grid--compact { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: var(--space-2); max-width: 900px; margin: 0 auto; }
@media (max-width: 900px) { .product-grid--compact { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.product-card--compact .product-card__title { font-size: 12px; }
.product-card--compact .product-card__price { font-size: 12px; }
.product-card--compact .btn { padding: 6px 8px; font-size: 11px; line-height: 1.2; border-radius: 10px; }

/* ---------- Seção "você também vai gostar" — escura e menor ---------- */
.related-products-shape {
  background: var(--color-yellow);
  border-radius: var(--radius-lg);
  padding: var(--space-5) var(--space-3);
}
.related-products-shape .section__heading { color: var(--color-black); font-size: clamp(18px, 2.4vw, 24px); margin-bottom: var(--space-3); }
.related-products-shape .product-grid--compact {
  grid-template-columns: repeat(auto-fit, minmax(110px, 130px));
  justify-content: center;
  align-items: center;
  gap: 16px;
  max-width: 620px;
  margin: 0 auto;
}
@media (max-width: 900px) { .related-products-shape .product-grid--compact { grid-template-columns: repeat(auto-fit, minmax(100px, 120px)); } }
.related-products-shape .product-card__title { color: var(--color-black); font-size: 11px; }
.related-products-shape .product-card__price { color: var(--color-black); opacity: 0.7; font-size: 11px; }
.related-products-shape .product-card__image-wrap { background: var(--color-white); }
.related-products-shape .btn { background: var(--color-black); color: var(--color-white); border-color: var(--color-black); padding: 7px 8px; font-size: 10px; }

/* ---------- UGC / Comunidade (com suporte a vídeo) ---------- */
.community-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--space-2); }
@media (max-width: 900px) { .community-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.community-item__media { position: relative; aspect-ratio: 4/5; border-radius: var(--radius-md); background: var(--color-cream); overflow: hidden; }
.community-item__media video, .community-item__media img { width: 100%; height: 100%; object-fit: cover; }
.community-item__media video { background: var(--color-cream); }
.community-item__play { position: absolute; width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.9); display: flex; align-items: center; justify-content: center; font-size: 12px; }
.community-item__handle { font-size: 12px; font-weight: 600; display: block; margin-top: 6px; }
.community-item__cta { font-size: 11px; text-decoration: underline; text-underline-offset: 3px; }

/* ---------- Split banner (quiz) ---------- */
.split-banner { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-3); align-items: stretch; }
@media (max-width: 900px) { .split-banner { grid-template-columns: 1fr; } }
.split-banner__text { background: var(--color-cream); border-radius: var(--radius-lg); padding: var(--space-5); display: flex; flex-direction: column; justify-content: center; gap: var(--space-2); }
.split-banner__heading { font-size: clamp(22px, 3.2vw, 32px); }
.split-banner__body { font-size: 13px; }
.split-banner__media { border-radius: var(--radius-lg); overflow: hidden; background: var(--color-cream); aspect-ratio: 4/3; }
.split-banner__media img { width: 100%; height: 100%; object-fit: cover; display: block; }
.split-banner--reverse { direction: rtl; }
.split-banner--reverse > * { direction: ltr; }

/* ---------- Categorias ---------- */
.category-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-2); }
@media (max-width: 900px) { .category-grid { grid-template-columns: 1fr; } }
.category-card { position: relative; aspect-ratio: 4/5; border-radius: var(--radius-lg); overflow: hidden; background: var(--color-cream); display: flex; align-items: flex-end; padding: var(--space-2); }
.category-card__label { position: relative; background: var(--color-white); padding: 6px 14px; border-radius: var(--radius-sm); font-size: 12px; font-weight: 700; text-transform: lowercase; }

/* ---------- Manifesto teaser ---------- */
.manifesto-section { background: #2e2a27; }
.manifesto-split { align-items: center; }
.manifesto-split__media { border-radius: var(--radius-lg); overflow: hidden; aspect-ratio: 1.9/1; background: #3a3632; }
.manifesto-split__media img { width: 100%; height: 100%; object-fit: cover; }
.manifesto-split__text { background: var(--color-white); border-radius: var(--radius-lg); color: var(--color-black); padding: var(--space-5); display: flex; flex-direction: column; justify-content: center; gap: var(--space-2); }
.manifesto__heading { font-size: clamp(22px, 3.2vw, 32px); margin-bottom: var(--space-2); color: var(--color-black); }
.manifesto__body { font-size: 13px; max-width: 480px; margin: 0 0 var(--space-3); opacity: 0.85; color: var(--color-black); }

/* ---------- Blog ---------- */
.blog-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-3); }
@media (max-width: 900px) { .blog-grid { grid-template-columns: 1fr; } }
.blog-card__image { position: relative; aspect-ratio: 4/3; border-radius: var(--radius-md); overflow: hidden; background: var(--color-cream); margin-bottom: var(--space-2); display: flex; align-items: center; justify-content: center; }
.blog-card__image img { width: 100%; height: 100%; object-fit: cover; }
.blog-card__tag { position: absolute; top: 10px; left: 10px; background: var(--color-white); font-size: 10px; font-weight: 700; padding: 4px 9px; border-radius: var(--radius-sm); }
.blog-card__title { font-family: var(--font-heading); font-size: 16px; margin-bottom: 4px; }
.blog-card__excerpt { font-size: 13px; color: var(--color-gray); }

/* ---------- Newsletter ---------- */
.newsletter { position: relative; overflow: hidden; background: var(--color-yellow); border-radius: var(--radius-lg); margin: 0 var(--space-3); padding: var(--space-5) var(--space-3); text-align: center; box-sizing: border-box; }
.newsletter__bg-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.4; z-index: 1; }
.newsletter__content { position: relative; z-index: 2; }
.newsletter__heading { font-size: clamp(22px, 3vw, 28px); margin-bottom: 14px; }
.newsletter__subheading { font-size: 13px; opacity: 0.9; max-width: 420px; margin: 0 auto 24px; }
.newsletter__form { display: flex; width: 100%; max-width: 400px; margin: var(--space-2) auto 0; gap: 8px; box-sizing: border-box; }
.newsletter__form input {
  flex: 1 1 auto; min-width: 0; width: 0; padding: 13px 16px; border-radius: var(--radius-button);
  border: 1.5px solid var(--color-black); font-family: var(--font-body); font-size: 14px; box-sizing: border-box;
}
.newsletter__form button {
  width: 46px; height: 46px; border-radius: var(--radius-button); border: 1.5px solid var(--color-black);
  background: var(--color-black); color: var(--color-white); cursor: pointer; flex: 0 0 46px; box-sizing: border-box;
}

@media (max-width: 480px) {
  .newsletter { padding: var(--space-4) var(--space-2); margin: 0 var(--space-2); }
  .newsletter__form { max-width: 100%; }
  .newsletter__form input { font-size: 13px; padding: 12px 14px; }
}

.newsletter__success { max-width: 400px; margin: var(--space-2) auto 0; }
.newsletter__success-text { font-size: 14px; font-weight: 600; margin-bottom: 12px; }
.newsletter__coupon {
  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px;
  background: var(--color-white); border: 1.5px dashed var(--color-black); border-radius: var(--radius-button);
  padding: 13px 18px; cursor: pointer; font-family: var(--font-body);
}
.newsletter__coupon span:first-child { font-weight: 700; font-size: 15px; letter-spacing: 0.03em; }
.newsletter__coupon-action { font-size: 12px; text-decoration: underline; color: var(--color-gray); flex-shrink: 0; }
.newsletter__success-note { font-size: 12px; opacity: 0.85; margin-top: 12px; }

/* ---------- Footer completo ---------- */
.site-footer { padding: var(--space-6) 0 var(--space-3); background: var(--color-cream); }
.site-footer__grid { display: grid; grid-template-columns: 1.4fr repeat(3, 1fr); gap: var(--space-3); margin-bottom: var(--space-4); }
@media (max-width: 900px) { .site-footer__grid { grid-template-columns: repeat(2, 1fr); } }
.site-footer__brand { font-family: var(--font-heading); font-size: 40px; color: var(--color-black); text-transform: lowercase; margin-bottom: 10px; }
.site-footer__col h4 { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: var(--space-2); }
.site-footer__col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.site-footer__col a, .site-footer__col p { font-size: 13px; color: var(--color-gray); }
.site-footer__social { display: flex; gap: 12px; margin-top: var(--space-2); }
.site-footer__social a { width: 32px; height: 32px; border-radius: 50%; background: var(--color-black); color: var(--color-white); display: flex; align-items: center; justify-content: center; font-size: 12px; }
.site-footer__bottom { border-top: 1px solid rgba(45,42,38,0.12); padding-top: var(--space-2); font-size: 11px; color: var(--color-gray); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
.site-footer__support-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.site-footer__support-list li { display: flex; align-items: flex-start; gap: 8px; font-size: 13px; color: var(--color-gray); }
.site-footer__support-list svg { flex-shrink: 0; margin-top: 2px; color: var(--color-black); }
.site-footer__support-list a { color: var(--color-gray); }
.site-footer__support-list a:hover { color: var(--color-black); }

/* ---------- Vídeos de cliente testando o produto (PDP) ---------- */
.pdp-ugc-block {
  background: var(--color-cream); border-radius: var(--radius-lg);
  padding: var(--space-3);
}
.pdp-ugc-block__heading {
  font-size: 15px; text-align: left; margin-bottom: 10px; color: var(--color-black); line-height: 1.2;
  font-family: var(--font-body); font-weight: 600; text-transform: lowercase;
}
.pdp-ugc-block__subheading {
  font-family: var(--font-body); font-size: 15px; text-align: center; color: var(--color-gray);
  margin: 0 auto var(--space-3); line-height: 1.5;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 8px;
}

.pdp-ugc-carousel { position: relative; max-width: 900px; margin: 0; }

.pdp-video-grid {
  display: flex; gap: 8px; overflow-x: auto; scroll-snap-type: x proximity;
  -webkit-overflow-scrolling: touch; padding-bottom: 4px;
  touch-action: pan-x;
}
.pdp-video-item { flex: 0 0 92px; scroll-snap-align: start; }
.pdp-video-item__media {
  position: relative; aspect-ratio: 9/16; border-radius: var(--radius-md);
  background: var(--color-white); overflow: hidden; cursor: pointer;
}
.pdp-video-item__media video, .pdp-video-item__media img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pdp-video-item__media video { background: var(--color-white); }
.pdp-video-item__media video:fullscreen { object-fit: contain; background: #000; }
.pdp-video-item__media video:-webkit-full-screen { object-fit: contain; background: #000; }
.pdp-video-item__media video::backdrop { background: #000; }
.pdp-video-item__play {
  position: absolute; bottom: 8px; right: 8px; width: 26px; height: 26px; border-radius: 50%;
  background: rgba(255,255,255,0.85); color: var(--color-black);
  display: flex; align-items: center; justify-content: center;
  pointer-events: none;
}
.pdp-video-item__play svg { width: 14px; height: 14px; }
.pdp-video-item__handle { display: block; margin-top: 6px; font-size: 11px; font-weight: 600; text-align: center; }

.pdp-ugc-arrow {
  position: absolute; top: 45%; transform: translateY(-50%); z-index: 2;
  width: 34px; height: 34px; border-radius: 50%; border: none;
  background: rgba(255,255,255,0.9); color: var(--color-black);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  box-shadow: 0 2px 8px rgba(45,42,38,0.15);
  transition: background .15s ease;
}
.pdp-ugc-arrow:hover { background: var(--color-white); }
.pdp-ugc-arrow--prev { left: -14px; }
.pdp-ugc-arrow--next { right: -14px; }

@media (max-width: 700px) {
  .pdp-ugc-block__heading { font-size: 14px; }
  .pdp-ugc-block__subheading { font-size: 13px; white-space: normal; overflow: visible; text-overflow: clip; }
  .pdp-video-item { flex: 0 0 80px; }
  .pdp-ugc-arrow { width: 38px; height: 38px; }
  .pdp-ugc-arrow--prev { left: -10px; }
  .pdp-ugc-arrow--next { right: -10px; }
}
.rite-placeholder { width: 100%; height: 100%; background: repeating-linear-gradient(45deg, rgba(45,42,38,0.06), rgba(45,42,38,0.06) 10px, transparent 10px, transparent 20px); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 12px; color: var(--color-gray); text-align: center; padding: 16px; box-sizing: border-box; }

/* ---------- Tag pill (filtros de coleção, menor e mais delicado) ---------- */
.tag-pill {
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--font-body); font-weight: 500; font-size: 12px;
  padding: 7px 16px; border-radius: 10px;
  border: 1px solid rgba(45,42,38,0.25);
  color: var(--color-black); background: transparent;
  text-transform: lowercase; letter-spacing: 0.01em;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tag-pill:hover { border-color: var(--color-black); }
.tag-pill--active { background: var(--color-black); color: var(--color-white); border-color: var(--color-black); }

/* ==========================================================================
   PÁGINAS ADICIONAIS — PDP, Coleção, Blog, Artigo, Carrinho, Páginas, 404
   (mantido da versão anterior — ainda não redesenhado nesta rodada)
   ========================================================================== */
.pdp { padding: var(--space-5) 0; }
.pdp__grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-6); align-items: start; }
@media (max-width: 900px) { .pdp__grid { grid-template-columns: 1fr; gap: var(--space-3); } }
.pdp__gallery-main { position: relative; background: var(--color-cream); border-radius: var(--radius-lg); width: 100%; aspect-ratio: 4/5; max-height: 900px; overflow: hidden; }
.pdp__gallery-slide {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  opacity: 0; visibility: hidden; z-index: 0; transition: opacity .3s ease;
}
.pdp__gallery-slide.is-active { opacity: 1; visibility: visible; z-index: 1; }
.pdp__gallery-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pdp__gallery-slide video { width: 100%; height: 100%; object-fit: contain; background: var(--color-black); display: block; }
.pdp__gallery-arrow {
  position: absolute; top: 50%; transform: translateY(-50%); z-index: 2;
  width: 34px; height: 34px; border-radius: 50%; border: none;
  background: rgba(255,255,255,0.85); color: var(--color-black);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  transition: background .15s ease;
}
.pdp__gallery-arrow:hover { background: var(--color-white); }
.pdp__gallery-arrow--prev { left: 10px; }
.pdp__gallery-arrow--next { right: 10px; }
@media (max-width: 700px) {
  .pdp__gallery-arrow { width: 40px; height: 40px; }
}
.pdp__gallery-counter {
  position: absolute; bottom: 10px; right: 10px; z-index: 2;
  background: rgba(45,42,38,0.7); color: var(--color-white); font-size: 11px; font-weight: 500;
  padding: 4px 10px; border-radius: 999px;
}
.pdp__gallery-layout { display: flex; flex-direction: row; align-items: flex-start; gap: var(--space-2); }
.pdp__gallery-main { order: 2; flex: 1; min-width: 0; }
.pdp__thumbs-col { order: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; flex-shrink: 0; min-height: 0; overflow: hidden; }

.pdp__thumbs-nav {
  display: flex; align-items: center; justify-content: center; width: 48px; height: 18px;
  border: none; background: none; color: var(--color-black); cursor: pointer; flex-shrink: 0;
  transition: color .15s ease;
}
.pdp__thumbs-nav:hover { color: var(--color-yellow); filter: brightness(0.85); }

.pdp__thumbs {
  display: flex; flex-direction: column; gap: 6px;
  width: 48px; flex: 1; min-height: 0; overflow-y: auto; scroll-behavior: smooth;
  scrollbar-width: none;
}
.pdp__thumbs::-webkit-scrollbar { display: none; }
.pdp__thumb { position: relative; flex: 0 0 48px; width: 48px; aspect-ratio: 1; border-radius: var(--radius-sm); background: var(--color-cream); overflow: hidden; cursor: pointer; border: 1.5px solid transparent; padding: 0; }
.pdp__thumb.is-active { border-color: var(--color-black); }
.pdp__thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pdp__thumb-play {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  background: rgba(45,42,38,0.35); color: var(--color-white); font-size: 10px;
}

@media (min-width: 900px) {
  .pdp__gallery-layout { gap: var(--space-3); }
  .pdp__gallery-main { margin-bottom: 0; }
  .pdp__thumbs-col { gap: 6px; }

  .pdp__thumbs-nav { width: 72px; height: 22px; }

  .pdp__thumbs { width: 72px; }
  .pdp__thumb { flex: 0 0 72px; width: 72px; }
}
.pdp__vendor { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-gray); margin-bottom: 8px; }
.pdp__title { font-size: clamp(24px, 2.8vw, 34px); margin-bottom: 12px; line-height: 1.05; }
.pdp__price { font-size: 18px; font-weight: 600; margin-bottom: var(--space-3); padding-bottom: var(--space-3); border-bottom: 1px solid rgba(45,42,38,0.1); }
.pdp__price s { color: var(--color-gray); margin-right: 8px; font-weight: 400; }
.pdp__purchase-card { background: var(--color-cream); border-radius: var(--radius-lg); padding: var(--space-3); margin-top: var(--space-3); }
.pdp__slogan {
  font-family: var(--font-body); font-weight: 700; font-size: 16px;
  color: var(--color-yellow);
  margin-top: 10px; line-height: 1.3;
}
@media (max-width: 700px) {
  .pdp__slogan { font-size: 13px; }
}
.pdp__description { font-size: 14px; line-height: 1.65; color: var(--color-black); margin-bottom: var(--space-3); }
.pdp__description p { margin-bottom: 14px; }
.pdp__description h1, .pdp__description h2, .pdp__description h3, .pdp__description h4 {
  font-family: var(--font-heading); font-weight: 400; font-size: 16px;
  margin: var(--space-3) 0 10px;
}
.pdp__description strong { font-weight: 600; }
.pdp__description ul, .pdp__description ol {
  list-style: none; padding: 0; margin: 10px 0 var(--space-2); display: flex; flex-direction: column; gap: 9px;
}
.pdp__description li {
  position: relative; padding-left: 20px; font-size: 13px; line-height: 1.5;
}
.pdp__description li::before {
  content: "●"; color: var(--color-yellow); position: absolute; left: 0; top: 0.1em; font-size: 10px;
}
.pdp__variant-group { margin-bottom: var(--space-2); }
.pdp__variant-label { font-size: 13px; font-weight: 600; margin-bottom: 6px; display: block; }
.pdp__variant-select { width: 100%; padding: 12px 14px; border-radius: var(--radius-sm); border: 1.5px solid rgba(45,42,38,0.2); background: var(--color-white); font-family: var(--font-body); font-size: 14px; }
.pdp__purchase-options { display: flex; gap: 6px; margin-bottom: var(--space-2); }
.pdp__purchase-option {
  flex: 1; display: flex; align-items: center; justify-content: center; text-align: center;
  gap: 4px; font-size: 10.5px; line-height: 1.25; cursor: pointer;
  padding: 6px 6px; border: 1.5px solid rgba(45,42,38,0.18); border-radius: var(--radius-sm);
  transition: border-color .15s ease, background .15s ease, color .15s ease;
}
.pdp__purchase-option input { position: absolute; opacity: 0; pointer-events: none; }
.pdp__purchase-option:has(input:checked) {
  border-color: var(--color-black); background: var(--color-black); color: var(--color-white);
}
.pdp__frequency-select {
  display: none; width: 100%; margin-bottom: var(--space-2);
  padding: 10px 12px; border-radius: var(--radius-sm); border: 1.5px solid rgba(45,42,38,0.2);
  background: var(--color-white); font-family: var(--font-body); font-size: 13px; color: var(--color-black);
}
.pdp__purchase-options:has(input[value="subscription"]:checked) + .pdp__frequency-select { display: block; }
.pdp__add-row { display: flex; gap: 8px; align-items: stretch; }
.pdp__add-row .btn { flex: 1; }
.pdp__qty-stepper {
  display: flex; align-items: center; flex-shrink: 0;
  border: 1.5px solid rgba(45,42,38,0.2); border-radius: var(--radius-button);
  background: var(--color-white); overflow: hidden;
}
.pdp__qty-btn {
  width: 34px; align-self: stretch; border: none; background: none;
  font-size: 16px; font-weight: 600; color: var(--color-black); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background .15s ease;
}
.pdp__qty-btn:hover { background: rgba(45,42,38,0.08); }
.pdp__qty-input {
  width: 34px; padding: 12px 0; border: none; background: none; text-align: center;
  font-family: var(--font-body); font-size: 15px; color: var(--color-black);
  -moz-appearance: textfield;
}
.pdp__qty-input::-webkit-outer-spin-button,
.pdp__qty-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.pdp__diff-list { list-style: none; margin: var(--space-3) 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.pdp__diff-list li { display: flex; gap: 10px; font-size: 14px; align-items: flex-start; }
.pdp__diff-list li::before { content: "●"; color: var(--color-yellow); flex-shrink: 0; }
.pdp__reviews-anchor { margin-top: var(--space-5); padding-top: var(--space-4); border-top: 1px solid rgba(45,42,38,0.1); }

.collection-banner { background: var(--color-cream); padding: var(--space-4) 0; text-align: center; margin-bottom: var(--space-4); }
.collection-banner__title { font-size: clamp(24px, 3.2vw, 34px); margin-bottom: 8px; }
.collection-banner__desc { font-size: 13px; max-width: 560px; margin: 0 auto; color: var(--color-gray); }
.collection-grid-wrap { padding-bottom: var(--space-5); }
.collection-empty { text-align: center; padding: var(--space-5) 0; color: var(--color-gray); }
.pagination { display: flex; justify-content: center; gap: 8px; margin-top: var(--space-4); }
.pagination a, .pagination span { padding: 8px 14px; border-radius: var(--radius-sm); border: 1.5px solid rgba(45,42,38,0.15); font-size: 14px; }
.pagination .current { background: var(--color-black); color: var(--color-white); border-color: var(--color-black); }

.blog-listing { padding: var(--space-5) 0; }
.article { padding: var(--space-5) 0; max-width: 720px; margin: 0 auto; }
.article__tag { display: inline-block; background: var(--color-yellow); font-size: 11px; font-weight: 700; padding: 5px 12px; border-radius: var(--radius-sm); margin-bottom: var(--space-2); }
.article__title { font-size: clamp(24px, 3.2vw, 32px); margin-bottom: var(--space-2); }
.article__image { border-radius: var(--radius-lg); overflow: hidden; margin-bottom: var(--space-3); aspect-ratio: 16/9; background: var(--color-cream); }
.article__body { font-size: 16px; line-height: 1.6; }
.article__body p { margin-bottom: var(--space-2); }
.article__back { display: inline-block; margin-top: var(--space-4); font-size: 14px; text-decoration: underline; }

.cart-page { padding: 0 0 var(--space-6); }
.cart-page__header { padding: var(--space-6) var(--space-3) var(--space-4); text-align: center; }
.cart-page__eyebrow { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-gray); margin-bottom: 8px; }
.cart-page__title { font-size: clamp(28px, 4vw, 40px); }

.cart-page__grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: var(--space-4); align-items: start; }
@media (max-width: 900px) { .cart-page__grid { grid-template-columns: 1fr; } }

.cart-items-card { background: var(--color-white); border: 1px solid rgba(45,42,38,0.08); border-radius: var(--radius-lg); padding: var(--space-3); }
.cart-item { display: grid; grid-template-columns: 76px 1fr auto; gap: var(--space-2); padding: var(--space-2) 0; border-bottom: 1px solid rgba(45,42,38,0.08); align-items: center; }
.cart-item:last-child { border-bottom: none; padding-bottom: 0; }
.cart-item:first-child { padding-top: 0; }
.cart-item__image { width: 76px; height: 76px; border-radius: var(--radius-sm); background: var(--color-cream); overflow: hidden; }
.cart-item__image img { width: 100%; height: 100%; object-fit: cover; }
.cart-item__title { font-family: var(--font-heading); font-size: 15px; margin-bottom: 4px; }
.cart-item__variant-select {
  font-size: 12px; color: var(--color-black); font-family: var(--font-body);
  padding: 5px 8px; border-radius: var(--radius-sm); border: 1.5px solid rgba(45,42,38,0.2);
  background: var(--color-white); margin-bottom: 8px; max-width: 100%;
}
.cart-item__variant-select:disabled { opacity: 0.5; }
.cart-item__price-row { display: flex; align-items: center; gap: 10px; font-size: 13px; }
.cart-item__qty-input { width: 52px; padding: 6px 8px; border-radius: var(--radius-sm); border: 1.5px solid rgba(45,42,38,0.2); font-family: var(--font-body); font-size: 13px; background: var(--color-white); }
.cart-item__remove {
  font-size: 11px; text-transform: lowercase; text-decoration: underline; text-underline-offset: 3px;
  color: var(--color-gray); background: none; border: none; cursor: pointer; padding: 0; align-self: start;
}

.cart-summary { background: var(--color-cream); border-radius: var(--radius-lg); padding: var(--space-4); height: fit-content; }
.cart-summary__title { font-family: var(--font-heading); font-size: 18px; margin-bottom: var(--space-2); }
.cart-summary__row { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: var(--space-2); }
.cart-summary__note { font-size: 11px; color: var(--color-gray); margin-bottom: var(--space-3); }

.cart-summary__gift { margin-bottom: var(--space-3); }
.cart-summary__gift-text { font-size: 12px; margin-bottom: 8px; line-height: 1.4; }
.cart-summary__gift-bar {
  width: 100%; height: 8px; border-radius: var(--radius-sm); background: rgba(45,42,38,0.1); overflow: hidden;
}
.cart-summary__gift-fill {
  height: 100%; background: var(--color-yellow); border-radius: var(--radius-sm); transition: width .3s ease;
}
.cart-summary__gift--unlocked {
  display: flex; align-items: center; gap: 8px; background: var(--color-yellow); border-radius: var(--radius-sm);
  padding: 10px 12px; font-size: 12px; font-weight: 600;
}

.cart-summary__brilhos {
  display: flex; align-items: center; gap: 8px; background: var(--color-yellow); border-radius: var(--radius-sm);
  padding: 10px 12px; font-size: 12px; font-weight: 500; margin-bottom: var(--space-3);
}

.cart-empty { text-align: center; padding: var(--space-6) var(--space-3); }
.cart-empty-card {
  max-width: 480px; margin: 0 auto; background: var(--color-cream); border-radius: var(--radius-lg);
  padding: var(--space-6) var(--space-4);
}
.cart-empty-card__heading { font-family: var(--font-heading); font-size: 22px; margin-bottom: 10px; }
.cart-empty-card__body { font-size: 13px; color: var(--color-gray); margin-bottom: var(--space-3); }

.simple-page { padding: var(--space-5) clamp(24px, 6vw, 40px); max-width: 720px; margin: 0 auto; }
.simple-page h1 { font-size: clamp(24px, 3.2vw, 32px); margin-bottom: var(--space-3); }
.simple-page__body { font-size: 16px; line-height: 1.6; }

.about-hero { background: var(--color-cream); border-radius: var(--radius-lg); padding: var(--space-5); margin-bottom: var(--space-5); text-align: center; }
.about-values { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); margin: var(--space-5) 0; }
@media (max-width: 900px) { .about-values { grid-template-columns: 1fr; } }
.about-value { text-align: center; }
.about-value__title { font-size: 18px; margin-bottom: 8px; }

.club-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); margin-bottom: var(--space-3); }
@media (max-width: 900px) { .club-steps { grid-template-columns: 1fr; } }
.club-step__number { font-family: var(--font-heading); font-size: 36px; color: var(--color-yellow); -webkit-text-stroke: 1.5px var(--color-black); margin-bottom: 10px; }

.club-table-wrap { max-width: 680px; margin: 0 auto; background: var(--color-cream); border-radius: var(--radius-lg); padding: var(--space-4); }
.club-table { width: 100%; border-collapse: separate; border-spacing: 0; }
.club-table thead th {
  text-align: left; padding: 12px 14px; font-size: 11px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.04em; color: var(--color-black); background: var(--color-yellow);
}
.club-table thead th:first-child { border-radius: var(--radius-sm) 0 0 var(--radius-sm); }
.club-table thead th:last-child { border-radius: 0 var(--radius-sm) var(--radius-sm) 0; }
.club-table tbody td { padding: 14px; font-size: 13px; border-bottom: 1px solid rgba(45,42,38,0.08); }
.club-table tbody tr:last-child td { border-bottom: none; }
.club-table tbody tr:nth-child(even) td { background: rgba(255,255,255,0.5); }

.club-faq details { border-bottom: 1px solid rgba(45,42,38,0.1); padding: var(--space-2) 0; }
.club-faq summary { cursor: pointer; font-weight: 600; font-size: 14px; list-style: none; }
.club-faq summary::-webkit-details-marker { display: none; }
.club-faq summary::after { content: "+"; float: right; font-family: var(--font-heading); font-size: 18px; color: var(--color-yellow); -webkit-text-stroke: 1px var(--color-black); }
.club-faq details[open] summary::after { content: "–"; }
.club-faq p { font-size: 13px; color: var(--color-gray); line-height: 1.6; margin-top: 10px; }

.teaser-hero { background: var(--color-black); color: var(--color-white); border-radius: var(--radius-lg); padding: var(--space-6) var(--space-4); text-align: center; }
.teaser-badge { display: inline-block; background: var(--color-yellow); color: var(--color-black); font-size: 12px; font-weight: 700; padding: 6px 16px; border-radius: var(--radius-sm); margin-bottom: var(--space-2); }
.teaser-form { display: flex; max-width: 420px; margin: var(--space-3) auto 0; gap: 8px; }
.teaser-form input { flex: 1; padding: 14px 18px; border-radius: var(--radius-button); border: none; font-family: var(--font-body); }
.teaser-form button { padding: 14px 24px; border-radius: var(--radius-button); border: none; background: var(--color-yellow); color: var(--color-black); font-weight: 600; cursor: pointer; }

.error-404 { text-align: center; padding: var(--space-6) var(--space-3); }
.error-404-card { max-width: 480px; margin: 0 auto; background: var(--color-white); border-radius: var(--radius-lg); padding: var(--space-6) var(--space-4); }
.error-404__code { font-family: var(--font-heading); font-size: 72px; color: var(--color-yellow); -webkit-text-stroke: 2px var(--color-black); line-height: 1; margin-bottom: 8px; }
.error-404__heading { font-size: 22px; margin-bottom: 10px; }
.error-404__body { font-size: 13px; color: var(--color-gray); margin-bottom: var(--space-3); }
.error-404__links { display: flex; justify-content: center; gap: 24px; margin-top: var(--space-3); }
.error-404__links a { font-size: 12px; text-transform: lowercase; text-decoration: underline; text-underline-offset: 3px; color: var(--color-gray); }

/* ==========================================================================
   RITE CLUBE — redesign inspirado em referência (polaroids + pattern)
   ========================================================================== */

.club-dot-pattern {
  background-color: var(--color-cream);
  background-image: radial-gradient(var(--color-yellow) 3.5px, transparent 3.5px);
  background-size: 26px 26px;
}

.club-hero-wrap { padding: var(--space-6) var(--space-3); }
.club-hero-card {
  max-width: 720px; margin: 0 auto; background: var(--color-white);
  border-radius: var(--radius-lg); padding: var(--space-6) var(--space-4);
  text-align: center; position: relative;
}
.club-hero-card__badge {
  display: inline-block; background: var(--color-black); color: var(--color-white);
  font-size: 11px; font-weight: 600; text-transform: lowercase; letter-spacing: 0.03em;
  padding: 7px 16px; border-radius: 999px; margin-bottom: var(--space-3);
}
.club-hero-card__heading { font-size: clamp(28px, 4.5vw, 44px); margin-bottom: 14px; }
.club-hero-card__body { font-size: 14px; color: var(--color-gray); max-width: 480px; margin: 0 auto var(--space-3); line-height: 1.6; }

/* Benefícios com ícone */
.club-benefits { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); }
@media (max-width: 900px) { .club-benefits { grid-template-columns: 1fr; gap: var(--space-3); } }
.club-benefit { text-align: center; }
.club-benefit__icon {
  width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid var(--color-black);
  display: flex; align-items: center; justify-content: center; margin: 0 auto 14px;
}
.club-benefit__title { font-family: var(--font-heading); font-size: 17px; margin-bottom: 6px; }
.club-benefit__text { font-size: 13px; color: var(--color-gray); line-height: 1.5; }

/* Seção polaroid */
.club-polaroid-section { background: var(--color-yellow); padding: var(--space-6) var(--space-3); position: relative; overflow: hidden; }
.club-polaroid-grid {
  max-width: 1100px; margin: 0 auto; display: grid;
  grid-template-columns: 1fr 1.1fr 1fr; gap: var(--space-3); align-items: center;
}
@media (max-width: 900px) { .club-polaroid-grid { grid-template-columns: 1fr; } }
.club-polaroid-col { display: flex; flex-direction: column; gap: var(--space-4); align-items: center; }
.club-polaroid {
  background: var(--color-white); padding: 10px 10px 34px; border-radius: 4px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.12); width: 100%; max-width: 220px;
}
.club-polaroid:nth-child(1) { transform: rotate(-4deg); }
.club-polaroid:nth-child(2) { transform: rotate(3deg); }
.club-polaroid__img { aspect-ratio: 1; background: var(--color-cream); border-radius: 2px; overflow: hidden; margin-bottom: 10px; }
.club-polaroid__img img { width: 100%; height: 100%; object-fit: cover; }
.club-polaroid__caption { font-family: var(--font-heading); font-size: 12px; text-align: center; color: var(--color-black); }

.club-polaroid-center {
  background: var(--color-white); border-radius: var(--radius-lg); padding: var(--space-4);
  text-align: center; position: relative; z-index: 2;
}
.club-polaroid-center__eyebrow { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-gray); margin-bottom: 10px; }
.club-polaroid-center__heading { font-family: var(--font-heading); font-size: clamp(22px, 3vw, 30px); line-height: 1.15; margin-bottom: 16px; }

/* Card final (dot pattern) */
.club-final-card {
  max-width: 560px; margin: 0 auto; background: var(--color-white);
  border-radius: var(--radius-lg); padding: var(--space-5) var(--space-4); text-align: center;
}

/* ==========================================================================
   BLOG — cards em estilo polaroid
   ========================================================================== */
.blog-hero-wrap { padding: var(--space-6) var(--space-3); }
.blog-hero-card {
  max-width: 640px; margin: 0 auto; background: var(--color-white);
  border-radius: var(--radius-lg); padding: var(--space-6) var(--space-4);
  text-align: center;
}
.blog-hero-card__heading { font-size: clamp(28px, 4.5vw, 44px); margin-bottom: 14px; }
.blog-hero-card__body { font-size: 14px; color: var(--color-gray); line-height: 1.6; max-width: 480px; margin: 0 auto; }

.blog-polaroid-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4) var(--space-3); max-width: 1100px; margin: 0 auto; }
@media (max-width: 900px) { .blog-polaroid-grid { grid-template-columns: 1fr; max-width: 420px; } }

.blog-polaroid {
  display: block; background: var(--color-white); padding: 10px 10px 18px;
  border-radius: 4px; box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  transition: transform .2s ease;
}
.blog-polaroid:hover { transform: rotate(0deg) !important; }
.blog-polaroid-grid > a:nth-child(3n+1) .blog-polaroid { transform: rotate(-2.5deg); }
.blog-polaroid-grid > a:nth-child(3n+2) .blog-polaroid { transform: rotate(1.5deg); }
.blog-polaroid-grid > a:nth-child(3n+3) .blog-polaroid { transform: rotate(-1.5deg); }

.blog-polaroid__img { position: relative; aspect-ratio: 4/3; background: var(--color-cream); border-radius: 2px; overflow: hidden; margin-bottom: 14px; }
.blog-polaroid__img img { width: 100%; height: 100%; object-fit: cover; }
.blog-polaroid__tag {
  position: absolute; top: 10px; left: 10px; background: var(--color-yellow);
  color: var(--color-black); font-size: 10px; font-weight: 700; text-transform: lowercase;
  padding: 4px 10px; border-radius: 999px;
}
.blog-polaroid__title { font-family: var(--font-heading); font-size: 17px; margin-bottom: 6px; padding: 0 4px; color: var(--color-black); }
.blog-polaroid__excerpt { font-size: 12px; color: var(--color-gray); padding: 0 4px; line-height: 1.5; }

/* ==========================================================================
   ARTIGO (post individual) — redesign combinando com o blog
   ========================================================================== */
.article-hero-wrap { padding: var(--space-6) var(--space-3) var(--space-4); }
.article-hero-card {
  max-width: 680px; margin: 0 auto; background: var(--color-white);
  border-radius: var(--radius-lg); padding: var(--space-5) var(--space-4); text-align: center;
}
.article-hero-card__tag {
  display: inline-block; background: var(--color-yellow); color: var(--color-black);
  font-size: 11px; font-weight: 700; text-transform: lowercase; padding: 5px 14px;
  border-radius: 999px; margin-bottom: 14px;
}
.article-hero-card__title { font-size: clamp(24px, 3.6vw, 36px); line-height: 1.1; }

.article-polaroid-wrap { max-width: 640px; margin: 0 auto var(--space-5); padding: 0 var(--space-3); }
.article-polaroid {
  background: var(--color-white); padding: 12px 12px 20px; border-radius: 4px;
  box-shadow: 0 10px 24px rgba(0,0,0,0.12); transform: rotate(-1deg);
}
.article-polaroid__img { aspect-ratio: 16/10; background: var(--color-cream); border-radius: 2px; overflow: hidden; }
.article-polaroid__img img { width: 100%; height: 100%; object-fit: cover; }

.article-body-wrap { max-width: 640px; margin: 0 auto; padding: 0 var(--space-3) var(--space-5); }
.article-body { font-size: 15px; line-height: 1.7; color: var(--color-black); }
.article-body p { margin-bottom: 16px; }
.article-body h2, .article-body h3 { font-family: var(--font-heading); font-weight: 400; font-size: 22px; margin: var(--space-3) 0 12px; }
.article-body ul, .article-body ol { list-style: none; padding: 0; margin: 12px 0 var(--space-2); display: flex; flex-direction: column; gap: 10px; }
.article-body li { position: relative; padding-left: 22px; font-size: 14px; }
.article-body li::before { content: "●"; color: var(--color-yellow); position: absolute; left: 0; top: 0.15em; font-size: 10px; }
.article-body strong { font-weight: 600; }
.article-body a { text-decoration: underline; text-underline-offset: 3px; }

.article-back-link {
  display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500;
  text-transform: lowercase; border: 1.5px solid var(--color-black); border-radius: 999px;
  padding: 10px 20px; margin-top: var(--space-3);
}

/* ==========================================================================
   GUMMIES (em breve) — redesign combinando com o resto do site
   ========================================================================== */
.gummies-final-card {
  max-width: 560px; margin: 0 auto; background: var(--color-black); color: var(--color-white);
  border-radius: var(--radius-lg); padding: var(--space-6) var(--space-4); text-align: center;
}
.gummies-final-card__heading { font-size: clamp(24px, 3.6vw, 34px); margin-bottom: 12px; color: var(--color-white); }
.gummies-final-card__body { font-size: 14px; opacity: 0.85; max-width: 420px; margin: 0 auto var(--space-3); line-height: 1.6; }

.gummies-final-card__form {
  display: flex; flex-wrap: wrap; gap: 10px; max-width: 420px; margin: var(--space-2) auto 0; box-sizing: border-box;
}
.gummies-final-card__form input {
  flex: 1 1 220px; min-width: 0; padding: 13px 16px; border-radius: var(--radius-button);
  border: 1.5px solid rgba(255,255,255,0.3); background: transparent; color: var(--color-white);
  font-family: var(--font-body); font-size: 14px; box-sizing: border-box;
}
.gummies-final-card__form input::placeholder { color: rgba(255,255,255,0.6); }
.gummies-final-card__btn {
  flex: 1 1 220px; min-width: 0; white-space: normal; padding: 13px 20px; border-radius: var(--radius-button);
  background: var(--color-yellow); color: var(--color-black); border: 1.5px solid var(--color-yellow);
  font-family: var(--font-body); font-size: 13px; font-weight: 600; text-transform: lowercase;
  cursor: pointer; box-sizing: border-box;
}

@media (max-width: 480px) {
  .gummies-final-card__form { flex-direction: column; }
  .gummies-final-card__form input,
  .gummies-final-card__btn { flex-basis: auto; width: 100%; }
}


/* ---------- Ajuste do título do widget de avaliações (Judge.me) ---------- */
.jdgm-rev-widg__title,
.jdgm-rev-widg__title *,
#judgeme_product_reviews h1,
#judgeme_product_reviews h2,
#judgeme_product_reviews h3,
#judgeme_product_reviews .jdgm-widget-title {
  font-size: clamp(18px, 3vw, 24px) !important;
  line-height: 1.2 !important;
  white-space: normal !important;
  overflow: visible !important;
  text-overflow: unset !important;
  max-width: 100% !important;
}

/* ==========================================================================
   DIFERENCIAIS DA MARCA — seção de tags (Home)
   ========================================================================== */
.brand-tags-section { padding: var(--space-6) var(--space-3); text-align: center; }
.brand-tags__subheading { font-size: 13px; color: var(--color-gray); max-width: 480px; margin: -8px auto var(--space-4); }

.brand-tags__wrap {
  display: flex; flex-wrap: wrap; justify-content: center; align-items: center;
  gap: 12px; max-width: 820px; margin: 0 auto;
}
.brand-tag {
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--font-body); font-weight: 600; font-size: 13px;
  text-transform: lowercase; letter-spacing: 0.01em;
  padding: 12px 22px; border-radius: 999px;
  background: var(--color-black); color: var(--color-white);
  transition: transform .15s ease;
}
.brand-tag:nth-child(even) { background: var(--color-yellow); color: var(--color-black); }
.brand-tag:nth-child(3n) { transform: rotate(-2deg); }
.brand-tag:nth-child(3n+1) { transform: rotate(1.5deg); }
.brand-tag:hover { transform: scale(1.05); }

@media (max-width: 700px) {
  .brand-tag { padding: 10px 18px; font-size: 12px; }
}

/* ==========================================================================
   PDP — accordion nativo (Diferenciais / Como usar / Ingredientes),
   acrescentado para o main-product.liquid atualizado. Nada acima foi
   alterado; isto só acrescenta um componente novo, no mesmo espírito
   visual do .club-faq (details/summary, sem JS).
   ========================================================================== */

.pdp-accordion-list { border-top: 1px solid rgba(45, 42, 38, 0.1); margin-top: var(--space-3); }
.pdp-accordion { border-bottom: 1px solid rgba(45, 42, 38, 0.1); padding: var(--space-2) 0; }
.pdp-accordion summary {
  cursor: pointer; font-weight: 600; font-size: 14px; list-style: none;
  display: flex; align-items: center; justify-content: space-between;
}
.pdp-accordion summary::-webkit-details-marker { display: none; }
.pdp-accordion summary::after {
  content: "+"; font-family: var(--font-heading); font-size: 18px; color: var(--color-yellow);
  -webkit-text-stroke: 1px var(--color-black); flex-shrink: 0; margin-left: var(--space-2);
}
.pdp-accordion[open] summary::after { content: "–"; }
.pdp-accordion .pdp__description { margin-top: 10px; margin-bottom: 0; }

/* ---------- Destaques com ícone/emoji (estilo "veja de pertinho" da Ollie) ---------- */
.pdp__highlights {
  list-style: none; margin: var(--space-3) 0; padding: 0;
  display: grid; grid-template-columns: 1fr 1fr; gap: 10px 16px;
}
.pdp__highlights-item {
  font-size: 13px; font-family: var(--font-body); font-weight: 500; color: var(--color-black);
  display: flex; align-items: center; gap: 8px; line-height: 1.3;
}
.pdp__highlights-icon {
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  width: 20px; height: 20px; color: var(--color-yellow);
}
.pdp__highlights-icon svg { width: 100%; height: 100%; }

/* ---------- Seletor de variante por bolinhas (cor), estilo Ollie ---------- */
.pdp__swatch-group { display: flex; flex-wrap: wrap; gap: 10px; }
.pdp__swatch { position: relative; display: inline-flex; cursor: pointer; padding: 3px; border-radius: 50%; }
.pdp__swatch input {
  position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer;
}
.pdp__swatch-circle {
  width: 28px; height: 28px; border-radius: 50%;
  background-color: var(--swatch-color, var(--color-cream));
  background-size: cover; background-position: center;
  border: 1px solid rgba(45, 42, 38, 0.15);
  transition: box-shadow .15s ease, transform .15s ease;
}
.pdp__swatch:hover .pdp__swatch-circle { transform: scale(1.08); }
.pdp__swatch.is-selected .pdp__swatch-circle,
.pdp__swatch input:checked + .pdp__swatch-circle {
  box-shadow: 0 0 0 2px var(--color-white), 0 0 0 3.5px var(--color-black);
}

/* ==========================================================================
   PÁGINA DE CONTATO — sections/main-page-contact.liquid
   Formulário nativo do Shopify, estilizado com as variáveis do tema.
   ========================================================================== */

.contact-page { padding: var(--space-6) 0; }
.contact-page__container { max-width: 640px; }

.contact-page__title { font-size: 32px; margin-bottom: var(--space-1); }
.contact-page__subtitle { color: var(--color-gray); font-size: 15px; line-height: 1.5; margin-bottom: var(--space-4); }

.contact-page__form { display: flex; flex-direction: column; gap: var(--space-2); }

.contact-page__row { display: flex; gap: var(--space-2); }
.contact-page__row .contact-page__field { flex: 1; }

.contact-page__field { display: flex; flex-direction: column; gap: 6px; }
.contact-page__field label { font-size: 13px; font-weight: 600; color: var(--color-black); }
.contact-page__optional { font-weight: 400; color: var(--color-gray); }

.contact-page__field input,
.contact-page__field textarea {
  font-family: var(--font-body); font-size: 14px; color: var(--color-black);
  padding: 12px 14px; border-radius: var(--radius-sm); border: 1.5px solid rgba(45,42,38,0.2);
  background: var(--color-white); resize: vertical;
}
.contact-page__field input:focus,
.contact-page__field textarea:focus { outline: none; border-color: var(--color-black); }

.contact-page__form .btn { align-self: flex-start; margin-top: var(--space-1); }

.contact-page__notice {
  padding: 12px 16px; border-radius: var(--radius-sm); font-size: 14px; margin-bottom: var(--space-1);
}
.contact-page__notice--success { background: var(--color-cream); color: var(--color-black); border: 1.5px solid var(--color-yellow); }
.contact-page__notice--error { background: #fdf0ee; color: #b3261e; border: 1.5px solid #b3261e33; }
.contact-page__notice--error ul { margin: 0; padding-left: 18px; }

@media (max-width: 700px) {
  .contact-page__row { flex-direction: column; }
  .contact-page__title { font-size: 26px; }
}

/* ==========================================================================
   PÁGINA DE KIT — sections/main-product-kit.liquid
   Reaproveita .pdp__swatch-*, .pdp-accordion*, .pdp__qty-* já existentes.
   Aqui só o que é específico da lista de produtos do kit.
   ========================================================================== */

.kit-picker-list { display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-2); }
.kit-picker__label { font-size: 13px; font-weight: 600; margin-bottom: 8px; }

.kit-choice-group { margin-bottom: var(--space-2); }
.kit-choice-options { display: flex; flex-wrap: wrap; gap: 10px; }
.kit-choice-option {
  position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px;
  width: 100px; padding: 10px; border: 1.5px solid rgba(45,42,38,0.18); border-radius: var(--radius-sm);
  cursor: pointer; text-align: center; transition: border-color .15s ease, background .15s ease;
}
.kit-choice-option input { position: absolute; opacity: 0; pointer-events: none; }
.kit-choice-option img { width: 56px; height: 56px; object-fit: cover; border-radius: var(--radius-sm); background: var(--color-cream); }
.kit-choice-option span { font-size: 11px; line-height: 1.3; }
.kit-choice-option.is-selected { border-color: var(--color-black); background: var(--color-cream); }

.kit-contents { margin-top: var(--space-3); }
.kit-contents__heading { font-size: 18px; margin-bottom: 10px; }

/* ==========================================================================
   KIT PERSONALIZÁVEL — sections/main-product-kit-custom.liquid
   Reaproveita .kit-choice-*, .kit-picker*, .pdp__swatch-* e .pdp-accordion*.
   Aqui só o que é específico dos campos "escolha seus produtos".
   ========================================================================== */

.kit-build__heading { font-size: 18px; margin-bottom: var(--space-2); }
.kit-slot-list { display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-3); }
.kit-slot__colors { margin-top: 12px; }
.kit-slot__colors[hidden] { display: none; }

.kit-choice-option.is-soldout { opacity: 0.45; cursor: not-allowed; }

.kit-contents__subheading { font-size: 13px; font-weight: 600; margin: var(--space-3) 0 6px; }

/* ==========================================================================
   PARCELAMENTO — snippets/installments.liquid
   "ou 6x de R$ XX sem juros no cartão", logo abaixo do preço nas páginas de produto e kit.
   ========================================================================== */
.pdp__installments { display: block; margin-top: 4px; font-size: 13px; font-weight: 400; line-height: 1.4; color: var(--color-gray); }
.pdp__installments strong { font-weight: 600; color: var(--color-black); }

/* ==========================================================================
   PREÇO COM DESCONTO — snippets/price-display.liquid
   Preço anterior riscado + preço atual + tag com a porcentagem (-30%).
   Usado nos cards de produto, nas páginas de produto e de kit e no carrinho.
   ========================================================================== */
.price-display { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; }
.price-display .price-display__old { margin: 0; color: var(--color-gray); font-weight: 400; font-size: 0.85em; }
.price-display__tag {
  background: var(--color-yellow); color: var(--color-black); font-family: var(--font-body);
  font-size: 11px; font-weight: 700; line-height: 1.4; padding: 2px 8px; border-radius: var(--radius-sm);
}
/* no fundo amarelo de "outras indicações" a tag amarela sumiria */
.related-products-shape .price-display__tag { background: var(--color-black); color: var(--color-yellow); }

/* ---------- Carrinho: tag "brinde" ao lado do nome do produto ---------- */
.cart-item__tag {
  display: inline-block; margin-left: 8px; vertical-align: middle; text-transform: lowercase;
  background: var(--color-yellow); color: var(--color-black); font-family: var(--font-body);
  font-size: 10px; font-weight: 700; line-height: 1.4; padding: 2px 8px; border-radius: var(--radius-sm);
}
