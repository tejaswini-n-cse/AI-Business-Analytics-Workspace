const root = document.documentElement;
const modeToggle = document.getElementById('modeToggle');
const insightText = document.getElementById('insightText');
const refreshInsight = document.getElementById('refreshInsight');
const counters = document.querySelectorAll('.kpi-value');

const insights = [
  {
    title: 'Optimize paid channels by reallocating 18% of budget to the highest-converting enterprise segment.',
    detail: 'Customer acquisition costs are trending down while engagement with premium tiers climbs. Strengthen value messaging to reduce churn across mid-market accounts.'
  },
  {
    title: 'Increase subscription upgrades with a tailored onboarding campaign for premium customers.',
    detail: 'Engagement peaks at week two, so deliver targeted retention nudges and automated reward incentives to maximize LTV.'
  },
  {
    title: 'Leverage AI-driven pricing simulations to unlock a 9% margin expansion.',
    detail: 'Forecast indicates customers can absorb a strategic premium in high-demand regions without sacrificing net growth.'
  },
  {
    title: 'Shorten sales cycles by focusing on higher-value leads with the strongest intent score.',
    detail: 'Predictive signals show a 31% increase in conversion when teams engage within 18 hours of lead capture.'
  }
];

const applyTheme = (theme) => {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
    modeToggle.textContent = 'Light';
  } else {
    root.removeAttribute('data-theme');
    modeToggle.textContent = 'Dark';
  }
};

modeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(current);
});

const animateCounters = () => {
  counters.forEach((counter) => {
    const target = +counter.dataset.target;
    const isCurrency = counter.textContent.trim().startsWith('$');
    let count = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));

    const update = () => {
      count += step;
      if (count >= target) {
        const value = target.toLocaleString();
        counter.textContent = isCurrency ? `$${value}` : value + (counter.dataset.target === '92' ? '%' : '');
        return;
      }
      counter.textContent = isCurrency ? `$${count.toLocaleString()}` : count.toLocaleString();
      requestAnimationFrame(update);
    };
    update();
  });
};

const randomInsight = () => {
  const choice = insights[Math.floor(Math.random() * insights.length)];
  insightText.innerHTML = `<h4>${choice.title}</h4><p>${choice.detail}</p>`;
};

refreshInsight.addEventListener('click', () => {
  randomInsight();
});

const growthCtx = document.getElementById('growthChart');
const forecastCtx = document.getElementById('forecastChart');

const growthChart = new Chart(growthCtx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Revenue',
        data: [830, 870, 920, 980, 1040, 1100, 1170, 1240, 1320, 1400, 1460, 1520],
        borderColor: '#61dafb',
        backgroundColor: 'rgba(97, 218, 251, 0.18)',
        fill: true,
        tension: 0.36,
        pointRadius: 4,
        pointHoverRadius: 7,
        pointBackgroundColor: '#61dafb'
      },
      {
        label: 'Conversion Rate',
        data: [4.2, 4.6, 4.9, 5.2, 5.7, 5.9, 6.2, 6.5, 6.9, 7.1, 7.5, 7.9],
        borderColor: '#34d399',
        backgroundColor: 'rgba(52, 211, 153, 0.18)',
        fill: true,
        tension: 0.36,
        pointRadius: 4,
        pointHoverRadius: 7,
        pointBackgroundColor: '#34d399'
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    aspectRatio: 2.2,
    plugins: {
      legend: {
        labels: { color: 'var(--text)' }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#fff',
        bodyColor: '#cbd5e1'
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: 'var(--muted)' }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.08)' },
        ticks: { color: 'var(--muted)' }
      }
    }
  }
});

const forecastChart = new Chart(forecastCtx, {
  type: 'bar',
  data: {
    labels: ['Forecast', 'Target', 'Variance'],
    datasets: [
      {
        label: 'Projected Growth',
        data: [74, 65, 12],
        backgroundColor: ['#61dafb', '#34d399', '#f59e0b'],
        borderRadius: 18,
        maxBarThickness: 36
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    aspectRatio: 2.2,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#fff',
        bodyColor: '#cbd5e1'
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: 'var(--muted)' }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.08)' },
        ticks: {
          color: 'var(--muted)',
          callback: (value) => `${value}%`
        },
        beginAtZero: true,
        max: 90
      }
    }
  }
});

window.addEventListener('load', () => {
  animateCounters();
  randomInsight();
});
