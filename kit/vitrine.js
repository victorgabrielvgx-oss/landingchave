(() => {
  const kit = document.querySelector('.collection');
  const slate = kit.querySelector('.slate');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.min(1, Math.max(0,x));
  const out = x => 1 - (1 - clamp(x)) ** 3;

  function plane(selector, name) {
    const host = document.createElement('div');
    host.className = 'motion';
    kit.querySelector(selector).append(host);
    return new Promise((resolve,reject) => {
      const scene = lottie.loadAnimation({
        container:host, renderer:'svg', autoplay:false, loop:false,
        path:'kit/'+name+'.json', assetsPath:'kit/',
        rendererSettings:{focusable:false}
      });
      scene.addEventListener('DOMLoaded', () => resolve(scene));
      scene.addEventListener('data_failed',reject);
    });
  }

  const papers = kit.querySelector('.back-plane');
  const devices = kit.querySelector('.front-plane');
  const ease = x => clamp(x)**2 * (3 - 2*clamp(x));
  const turn = (frame, a, b) => ease((frame-a)/(b-a));
  async function reveal() {
    if (!window.lottie || reduced.matches) return;
    const planes = await Promise.all([
      plane('.back-plane','cadernos'), plane('.front-plane','dispositivos')
    ]);
    const sheets = [...papers.querySelectorAll('g image')];
    const [notebook,phone] = devices.querySelectorAll('g image');
    let start = performance.now();
    let queued = 0;
    let lastFrame = -1;
    let complete = true;
    let active = false;
    let observer;
    function render(now) {
      if (!active) return;
      queued = 0;
      // The full reveal is deliberately short. Every asset reaches its final
      // position inside this two-second pass.
      const frame = (now-start)*.18;
      if (frame >= 360 || reduced.matches) complete = true;
      const scroll = !complete || reduced.matches ? 0 : clamp(scrollY / (kit.getBoundingClientRect().bottom+scrollY));
      const t = complete ? 360 + 120 * scroll : frame;
      if (Math.floor(t) !== lastFrame) {
        lastFrame = Math.floor(t);
        planes.forEach(p => p.goToAndStop(lastFrame,true));
        const swing = out(t/52);
        const retreat = turn(t,54,109) - turn(t,267,343);
        const yaw = -30 + 25*swing - 15*retreat + 10*scroll;
        const pitch = 11 - 6*swing + 11*retreat + 8*scroll;
        const roll = -8 + 7*swing - 2*retreat + 3*scroll;
        const zoom = .83 + .17*swing + .12*(swing-turn(t,45,93)) - .26*retreat - .08*scroll;
        slate.style.transform = 'rotateX('+pitch+'deg) rotateY('+yaw+'deg) rotateZ('+roll+'deg) scale('+zoom+')';
        slate.style.opacity = 1-retreat*.98;
        slate.style.setProperty('--glint',(-90+275*clamp(t/59))+'%');
        // Move the stack behind the tablet while the notebook covers the middle.
        papers.style.zIndex = t < 226 ? 2 : 0;
        sheets.forEach((sheet,i) => {
          const open = out((t-[128,110,82,56][i])/54);
          const side = i%2 ? 1 : -1;
          sheet.style.transformOrigin = side === 1 ? 'right center' : 'left center';
          sheet.style.transform = 'perspective(680px) rotateY('+(side*(78-74*open))+'deg)';
        });
        notebook.style.transform = 'perspective(900px) rotateX('+(63*(1-out((t-187)/48)))+'deg) rotateY('+(-12*turn(t,215,272)+12*turn(t,279,337))+'deg)';
        phone.style.transform = 'perspective(730px) rotateY('+(-76*(1-out((t-234)/49))+13*turn(t,247,277)-13*turn(t,275,334))+'deg)';
        kit.classList.toggle('presenting',!complete);
      }
      if (!complete) schedule();
      else {
        active = false;
        kit.classList.remove('presenting');
      }
    }
    function schedule() {
      if (!queued) queued = requestAnimationFrame(render);
    }
    function begin() {
      if (active || reduced.matches) return;
      active = true;
      complete = false;
      lastFrame = -1;
      start = performance.now();
      kit.classList.add('assembled','presenting');
      schedule();
    }
    kit.classList.add('assembled');
    reduced.addEventListener('change',schedule);
    observer = new IntersectionObserver(entries => {
      const visible = entries.at(-1).isIntersecting;
      if (visible) begin();
      else {
        active = false;
        complete = true;
        if (queued) cancelAnimationFrame(queued);
        queued = 0;
        kit.classList.remove('presenting');
      }
    }, {threshold: 0.18});
    observer.observe(kit);
  }
  reveal().catch(() => kit.classList.remove('assembled','presenting'));
})();
