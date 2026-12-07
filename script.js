'use strict';

// Historical evaluation_v2 results: single LightFM WARP vs PINLM Engine exp-244. Not live results.
// Sources and comparison conditions: VIDEO_BACK/tree/pinlm_engine/research/pinlm_engine/results/comparison.json
const metrics = {
  recall: { label: 'Recall@10', baseline: '0.0461485', combined: '0.0567453', gain: '23.0', max: 0.06 },
  ndcg: { label: 'NDCG@10', baseline: '0.0986371', combined: '0.1164173', gain: '18.0', max: 0.12 },
  hit: { label: 'Hit Rate@10', baseline: '0.544', combined: '0.668', gain: '22.8', max: 1 },
};

function updateMetric(input) {
    const metric = metrics[input.value];
    document.getElementById('metric-gain').replaceChildren(
      document.createTextNode(`+${metric.gain}`),
      Object.assign(document.createElement('span'), { textContent: '%' }),
    );
    document.getElementById('axis-mid').textContent = metric.max / 2;
    document.getElementById('axis-max').textContent = metric.max;
    for (const series of ['baseline', 'combined']) {
      document.getElementById(`${series}-bar`).style.width = `${Number(metric[series]) / metric.max * 100}%`;
      document.getElementById(`${series}-value`).textContent = metric[series];
    }
    document.querySelector('.bar-chart').setAttribute('aria-label', `${metric.label}: 단일 LightFM ${metric.baseline}, PINLM Engine ${metric.combined}. 축 범위 0부터 ${metric.max}.`);
}

document.querySelectorAll('input[name="metric"]').forEach(input => {
  input.addEventListener('change', () => updateMetric(input));
});
window.addEventListener('pageshow', () => {
  updateMetric(document.querySelector('input[name="metric"]:checked'));
});

// Native links keep navigation usable without JavaScript.
if ('IntersectionObserver' in window) {
  const navLinks = [...document.querySelectorAll('.navlinks a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px' });
  ['top', 'projects', 'stack', 'experience', 'contact'].forEach(id => observer.observe(document.getElementById(id)));
}

// Include implementation details in printed copies, preserving screen state.
let detailsBeforePrint = [];
window.addEventListener('beforeprint', () => {
  detailsBeforePrint = [...document.querySelectorAll('details')].map(el => [el, el.open]);
  detailsBeforePrint.forEach(([el]) => { el.open = true; });
});
window.addEventListener('afterprint', () => {
  detailsBeforePrint.forEach(([el, open]) => { el.open = open; });
});
