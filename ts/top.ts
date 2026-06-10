/**
 * 縺ｾ縺ｪ縺ｳ縺ｰ 窶� main.ts
 *
 * 繝医ャ繝励�壹�ｼ繧ｸ縺ｮ繧､繝ｳ繧ｿ繝ｩ繧ｯ繧ｷ繝ｧ繝ｳ邂｡逅�
 * - 繧ｫ繝ｼ繝峨�ｮ繧ｯ繝ｪ繝�繧ｯ�ｼ上く繝ｼ繝懊�ｼ繝画桃菴�
 * - 繝壹�ｼ繧ｸ驕ｷ遘ｻ�ｼ�data-href�ｼ�
 * - 繝｢繝ｼ繧ｷ繝ｧ繝ｳ霆ｽ貂帛ｯｾ蠢�
 */

// -----------------------------------------------
// 蝙句ｮ夂ｾｩ
// -----------------------------------------------

/** 繧ｫ繝ｼ繝峨�ｮ遞ｮ蛻･ */
type UserRole = 'learner' | 'educator';

/** 繧ｫ繝ｼ繝芽ｦ∫ｴ�縺ｫ莉倅ｸ弱☆繧九ョ繝ｼ繧ｿ螻樊ｧ縺ｮ蝙� */
interface CardData {
  role: UserRole;
  href: string;
}

// -----------------------------------------------
// 繧ｫ繝ｼ繝牙�晄悄蛹�
// -----------------------------------------------

/**
 * .card 隕∫ｴ�繧貞叙蠕励＠縲√け繝ｪ繝�繧ｯ繝ｻ繧ｭ繝ｼ繝懊�ｼ繝峨う繝吶Φ繝医ｒ險ｭ螳壹☆繧�
 */
function initCards(): void {
  const cards = document.querySelectorAll<HTMLElement>('.card');

  cards.forEach((card) => {
    // 繧ｭ繝ｼ繝懊�ｼ繝峨し繝昴�ｼ繝茨ｼ�Enter / Space�ｼ�
    card.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCardActivate(card);
      }
    });

    // 繝槭え繧ｹ繧ｯ繝ｪ繝�繧ｯ
    card.addEventListener('click', () => {
      handleCardActivate(card);
    });
  });
}

/**
 * 繧ｫ繝ｼ繝峨′繧｢繧ｯ繝�繧｣繝悶↓縺ｪ縺｣縺溘→縺阪�ｮ蜃ｦ逅�
 * data-href 縺後≠繧後�ｰ縺昴�ｮ繝壹�ｼ繧ｸ縺ｸ驕ｷ遘ｻ
 */
function handleCardActivate(card: HTMLElement): void {
  const href = card.dataset.href;

  // 繧｢繝九Γ繝ｼ繧ｷ繝ｧ繝ｳ莉倥″繝輔ぅ繝ｼ繝峨ヰ繝�繧ｯ
  card.classList.add('is-pressed');
  setTimeout(() => card.classList.remove('is-pressed'), 200);

  if (href) {
    // 螳滄圀縺ｮ驕ｷ遘ｻ�ｼ域悽逡ｪ縺ｧ縺ｯ router 縺ｫ蟾ｮ縺玲崛縺亥庄閭ｽ�ｼ�
    window.location.href = href;
  } else {
    // href 譛ｪ險ｭ螳壹�ｮ蝣ｴ蜷医�ｯ繧ｳ繝ｳ繧ｽ繝ｼ繝ｫ縺ｫ騾夂衍�ｼ磯幕逋ｺ逕ｨ�ｼ�
    const role = card.classList.contains('card-learner') ? 'learner' : 'educator';
    console.info(`[縺ｾ縺ｪ縺ｳ縺ｰ] 繧ｫ繝ｼ繝蛾∈謚�: ${role}`);
  }
}

// -----------------------------------------------
// 繝｢繝ｼ繧ｷ繝ｧ繝ｳ霆ｽ貂帛ｯｾ蠢�
// -----------------------------------------------

/**
 * prefers-reduced-motion 縺梧怏蜉ｹ縺ｪ繧蛾峇繧｢繝九Γ繝ｼ繧ｷ繝ｧ繝ｳ繧貞●豁｢縺吶ｋ
 */
function applyReducedMotion(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    const clouds = document.querySelectorAll<HTMLElement>('.cloud');
    clouds.forEach((cloud) => {
      cloud.style.animation = 'none';
    });
  }
}

// -----------------------------------------------
// 繧ｨ繝ｳ繝医Μ繝ｼ繝昴う繝ｳ繝�
// -----------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initCards();
  applyReducedMotion();
});
