let constrain = 5;
let mouseOverContainer = document.getElementById("ex1-layer");

function transforms(x, y, el) {
  el.style.transform = '';
  let box = el.getBoundingClientRect();

  let calcX = -(y - box.y - (box.height / 2)) / (el.dataset.scale == 2 ? constrain * 2 : constrain);
  let calcY = (x - box.x - ((box.width ? box.width : 71) / 2)) / (el.dataset.scale == 2 ? constrain * 2 : constrain);

  if(box.width === 0) {
    return `translate(35.5px) perspective(${94}px) ` +
    `rotateX(${calcX}deg) ` +
    `rotateY(${calcY}deg) translate(-35.5px)`;
  }

  return `perspective(${94}px) ` +
  `rotateX(${calcX}deg) ` +
  `rotateY(${calcY}deg)`;
};

//mousemove
function hoverCard(e) {
  let target = e.target;
  let position = [e.clientX, e.clientY, e.target];

  target.style.transform = transforms.apply(null, position);
}

// mouseout
function noHoverCard(e) {
  e.target.style.transform = '';
}

document.addEventListener('pointerover', event => {
  if(document.documentElement.lang !== 'zh-CN' || !event.target.matches('.jokerCard, .modifierCard, .jmodifierCard')) return;
  if(event.target.dataset.scale === '2') return;

  const tooltip = event.target.parentElement.querySelector(':scope > .tooltiptext');
  if(!tooltip) return;

  tooltip.style.removeProperty('--tooltip-offset-x');
  const { left, right } = tooltip.getBoundingClientRect();
  const gutter = 8;
  const rightLimit = document.documentElement.clientWidth - gutter;
  const offset = Math.max(0, gutter - left) + Math.min(0, rightLimit - right);
  tooltip.style.setProperty('--tooltip-offset-x', `${offset}px`);
});

// onmousemove = 'hoverCard(event)' onmouseout = 'noHoverCard(event)'
