window.addEventListener("DOMContentLoaded", () => {
  const moon = document.querySelector('.moon');
  const hero = document.querySelector('.hero');

  if (!moon || !hero) return;

  let amount = 0;
  let direction = 1;

  const animate = () => {
    amount += 0.22 * direction;
    if (amount > 16 || amount < -8) direction *= -1;
    moon.style.transform = `translateX(${90 + amount}px)`;
    hero.style.backgroundPosition = `${50 + amount * 0.06}% ${20 - amount * 0.04}%`;
    requestAnimationFrame(animate);
  };

  animate();
});
