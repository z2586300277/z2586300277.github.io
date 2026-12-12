// AI 三维编辑器推广卡片
(function () {
  if (sessionStorage.getItem('editorCardClosed')) return;

  const style = document.createElement('style');
  style.textContent = `
    .edt-promo-card--v1 {
      position: fixed;
      top: 60px;
      right: 20px;
      width: 240px;
      box-sizing: border-box;
      padding: 12px 12px 8px;
      border-radius: 8px;
      background: rgba(31, 31, 46, 0.95);
      border: 1px solid rgba(129, 140, 248, 0.28);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      z-index: 9999;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
      color: #fff;
      user-select: none;
      backdrop-filter: blur(8px);
      animation: edt-promo-slidein--v1 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .edt-promo-card--v1::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      height: 2px;
      background: linear-gradient(90deg, #2656f4, #ce6bf3);
    }

    @keyframes edt-promo-slidein--v1 {
      from { opacity: 0; transform: translateX(300px); }
      to { opacity: 1; transform: translateX(0); }
    }

    .edt-promo-card__title--v1 {
      display: flex;
      align-items: flex-end;
      margin: 0 14px 5px 0;
      font-size: 13px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
    }

    .edt-promo-card__title--v1 span {
      margin-left: 6px;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.5;
      color: rgba(255, 255, 255, 0.92);
      position: relative;
      top: 2px;
    }

    .edt-promo-card__desc--v1 {
      margin: 0 0 8px;
      font-size: 10.5px;
      line-height: 1.35;
      color: rgba(255, 255, 255, 0.92);
      white-space: nowrap;
    }

    .edt-promo-card__actions--v1 {
      display: flex;
      gap: 8px;
    }

    .edt-promo-card__btn--v1 {
      flex: 1;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      box-sizing: border-box;
      height: 22px;
      margin: 0;
      padding: 0 8px;
      border: 1px solid transparent;
      border-radius: 3px;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0) 46%) padding-box,
        linear-gradient(100deg, #3b6cff 0%, #7c5cfc 58%, #d46bff 130%) padding-box;
      color: #fff;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.02em;
      line-height: 1;
      text-decoration: none;
      cursor: pointer;
      box-shadow: 0 1px 0 rgba(255, 255, 255, 0.28) inset, 0 4px 10px rgba(70, 78, 220, 0.28);
      transition: filter 0.2s, box-shadow 0.2s;
    }

    .edt-promo-card__btn--secondary-v1 {
      background: rgba(255, 255, 255, 0.04);
      border-color: rgba(255, 255, 255, 0.2);
      color: rgba(255, 255, 255, 0.88);
      box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08) inset;
    }

    .edt-promo-card__btn--v1:hover {
      filter: brightness(1.08);
      box-shadow: 0 1px 0 rgba(255, 255, 255, 0.34) inset, 0 4px 12px rgba(90, 80, 230, 0.4);
    }

    .edt-promo-card__btn--secondary-v1:hover {
      background: rgba(255, 255, 255, 0.08);
      box-shadow: 0 1px 0 rgba(255, 255, 255, 0.12) inset;
    }

    .edt-promo-card__close--v1 {
      position: absolute;
      top: 6px;
      right: 6px;
      padding: 0 2px;
      border: none;
      background: none;
      color: rgba(255, 255, 255, 0.45);
      font-size: 15px;
      line-height: 1;
      cursor: pointer;
    }

    .edt-promo-card__close--v1:hover {
      color: #fff;
    }

    @media (max-width: 640px) {
      .edt-promo-card--v1 {
        width: 220px;
        top: 10px;
        right: 10px;
        padding: 9px 10px 8px;
      }
      .edt-promo-card__desc--v1 {
        font-size: 10px;
      }
    }
  `;
  document.head.appendChild(style);

  const card = document.createElement('div');
  card.className = 'edt-promo-card--v1';
  card.innerHTML = `
    <button class="edt-promo-card__close--v1" aria-label="关闭">×</button>
    <div class="edt-promo-card__title--v1">AI Agent 3D 编辑器<span>2026-12-12发布</span></div>
    <div class="edt-promo-card__desc--v1">永久免费、无任何限制、无需商用授权</div>
    <div class="edt-promo-card__actions--v1">
      <a href="https://ylfq.github.io/three-editor/#/editor"
         target="_blank"
         rel="noopener noreferrer"
         class="edt-promo-card__btn--v1">👋点击体验</a>
      <a href="https://github.com/ylfq/three-editor"
         target="_blank"
         rel="noopener noreferrer"
         class="edt-promo-card__btn--v1 edt-promo-card__btn--secondary-v1">github源码⭐</a>
    </div>
  `;

  const insertCard = () => {
    if (!document.body) {
      setTimeout(insertCard, 100);
      return;
    }
    document.body.appendChild(card);
    card.querySelector('.edt-promo-card__close--v1').addEventListener('click', () => {
      card.style.animation = 'edt-promo-slidein--v1 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) reverse';
      setTimeout(() => card.remove(), 400);
      sessionStorage.setItem('editorCardClosed', '1');
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertCard);
  } else {
    insertCard();
  }
})();
