// Built from app.jsx. Make code changes there, then rebuild.
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useEffect
} = React;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = window.CONTENT;
const CAMPUS = PICS.campus || {
  src: 'photos/illinois-logo.png',
  alt: 'University of Illinois logo'
};
// Top menu [section id, label]
const NAV = [['home', 'Home'], ['about', 'About'], ['work', 'Work'], ['education', 'Education'], ['certs', 'Skills']];
function Photos({
  label,
  imgs
}) {
  const track = React.useRef(null);
  // Pop-up: click a photo (or press Enter on it) to open it
  const box = React.useRef(null);
  const [big, setBig] = useState(null);
  useEffect(() => {
    if (big) box.current.showModal();
  }, [big]);
  const move = d => {
    const t = track.current,
      end = t.scrollWidth - t.clientWidth,
      x = t.scrollLeft;
    t.scrollTo({
      left: d > 0 && x >= end - 4 ? 0 : d < 0 && x <= 4 ? end : x + d * (t.firstChild.offsetWidth + 10)
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "strip"
  }, (!imgs || imgs.length > 3) && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": 'Previous ' + label + ' photo',
    onClick: () => move(-1)
  }, "\u2039"), /*#__PURE__*/React.createElement("div", {
    className: "track",
    ref: track
  }, imgs ? imgs.map((p, n) => /*#__PURE__*/React.createElement("img", {
    className: "shot",
    key: n,
    src: p.src,
    alt: p.alt,
    style: {
      objectPosition: p.position
    },
    tabIndex: "0",
    title: "Click to enlarge",
    onClick: () => setBig(p),
    onKeyDown: e => {
      if (e.key === 'Enter') setBig(p);
    }
  })) : [1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("div", {
    className: "shot",
    key: n
  }, "Photo ", n))), (!imgs || imgs.length > 3) && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": 'Next ' + label + ' photo',
    onClick: () => move(1)
  }, "\u203A"), /*#__PURE__*/React.createElement("dialog", {
    className: "popup",
    ref: box,
    onClose: () => setBig(null),
    onClick: e => {
      if (e.target === box.current) box.current.close();
    }
  }, big && /*#__PURE__*/React.createElement("figure", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Close photo",
    onClick: () => box.current.close()
  }, "\u2715"), /*#__PURE__*/React.createElement("img", {
    src: big.src,
    alt: big.alt
  }), /*#__PURE__*/React.createElement("figcaption", null, big.alt))));
}
const Social = ({
  href,
  name,
  icon
}) => {
  const props = {
    className: 'btn social',
    href,
    target: '_blank',
    rel: 'noopener',
    'aria-label': name,
    title: name
  };
  // Medium uses its own icon picture; the others come from Font Awesome
  return icon === 'medium' ? /*#__PURE__*/React.createElement("a", props, /*#__PURE__*/React.createElement("img", {
    src: (PICS.medium || {
      src: 'photos/medium.png'
    }).src,
    alt: ""
  })) : /*#__PURE__*/React.createElement("a", _extends({}, props, {
    dangerouslySetInnerHTML: {
      __html: `<i class="fa-brands fa-${icon}" aria-hidden="true"></i>`
    }
  }));
};
const Face = ({
  p
}) => /*#__PURE__*/React.createElement("img", {
  src: p.src,
  alt: p.alt,
  style: {
    objectPosition: p.position,
    transform: `scale(${p.zoom || 1})`,
    transformOrigin: p.position
  }
});
function Flashcard() {
  const [i, setI] = useState(0);
  const [turn, setTurn] = useState(false);
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setTurn(true), 2800);
    return () => clearTimeout(t);
  }, [i]);
  useEffect(() => {
    if (!turn) return;
    const t = setTimeout(() => {
      setI(n => (n + 1) % C.interests.length);
      setTurn(false);
    }, 250);
    return () => clearTimeout(t);
  }, [turn]);
  const next = () => still ? setI((i + 1) % C.interests.length) : setTurn(true);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    title: "Next card",
    className: turn ? 'flash turn' : 'flash',
    onClick: next
  }, C.interests[i][1], " ", C.interests[i][0]);
}
// Turns one phrase inside a sentence into a link
function linked(text, phrase, url) {
  const i = phrase ? text.indexOf(phrase) : -1;
  if (i < 0) return text;
  return /*#__PURE__*/React.createElement(React.Fragment, null, text.slice(0, i), /*#__PURE__*/React.createElement("a", {
    className: "brand",
    href: url,
    target: "_blank",
    rel: "noopener"
  }, phrase), text.slice(i + phrase.length));
}
function Tabs({
  label,
  items
}) {
  const [on, setOn] = useState(0);
  return /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    "aria-label": label
  }, items.map((x, n) => /*#__PURE__*/React.createElement("button", {
    key: n,
    role: "tab",
    "aria-selected": n === on,
    onClick: () => setOn(n)
  }, x.tab, x.sub && /*#__PURE__*/React.createElement("small", {
    style: {
      color: 'inherit'
    }
  }, x.sub)))), /*#__PURE__*/React.createElement("div", null, items.map((x, n) => /*#__PURE__*/React.createElement("div", {
    key: n,
    role: "tabpanel",
    hidden: n !== on
  }, x.roles.map((r, m) => /*#__PURE__*/React.createElement("div", {
    className: "role",
    key: m
  }, /*#__PURE__*/React.createElement("h3", null, r.title), /*#__PURE__*/React.createElement("small", null, r.type), /*#__PURE__*/React.createElement("small", null, r.date), r.bullets && /*#__PURE__*/React.createElement("ul", {
    className: "points"
  }, r.bullets.map((b, k) => /*#__PURE__*/React.createElement("li", {
    key: k
  }, linked(b, r.linkText, r.linkUrl))))))))));
}
// the About me paragraph: company names become bold links
function about() {
  const links = new Map(C.aboutLinks || []);
  if (!links.size) return C.about;
  const find = new RegExp('(' + [...links.keys()].map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')');
  return C.about.split(find).map((t, i) => i % 2 === 0 ? t : /*#__PURE__*/React.createElement("a", {
    key: i,
    className: "brand",
    href: links.get(t),
    target: "_blank",
    rel: "noopener"
  }, t));
}
const Section = ({
  id,
  title,
  children
}) => /*#__PURE__*/React.createElement("section", {
  id: id,
  className: "fade"
}, /*#__PURE__*/React.createElement("h2", null, title), children);

// Black and white photo; color follows the cursor. Click or tap for full color.
function ColorPhoto({
  p
}) {
  const [full, setFull] = useState(false);
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', e.clientX - r.left + 'px');
    e.currentTarget.style.setProperty('--y', e.clientY - r.top + 'px');
  };
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: full ? 'photo full' : 'photo',
    "aria-label": "Show photo in color",
    "aria-pressed": full,
    onPointerMove: move,
    onPointerDown: move,
    onClick: () => setFull(!full)
  }, /*#__PURE__*/React.createElement("span", {
    className: "bw"
  }, /*#__PURE__*/React.createElement(Face, {
    p: p
  })), /*#__PURE__*/React.createElement("span", {
    className: "color",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(Face, {
    p: p
  })));
}
function App() {
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        o.unobserve(e.target);
      }
    }), {
      threshold: .1
    });
    document.querySelectorAll('.fade').forEach(e => o.observe(e));
    const links = [...document.querySelectorAll('nav a[href^="#"]:not(.name)')];
    const onScroll = () => {
      let cur = links[0];
      links.forEach(a => {
        if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .35) cur = a;
      });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) cur = links[links.length - 1];
      links.forEach(a => a.classList.toggle('on', a === cur));
    };
    addEventListener('scroll', onScroll, {
      passive: true
    });
    addEventListener('resize', onScroll);
    onScroll();
    return () => {
      o.disconnect();
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Sections"
  }, /*#__PURE__*/React.createElement("a", {
    className: "name",
    href: "#home"
  }, C.name), NAV.map(([id, t]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: '#' + id
  }, t)), /*#__PURE__*/React.createElement("span", {
    className: "icons"
  }, /*#__PURE__*/React.createElement(Social, {
    href: C.linkedin,
    name: "LinkedIn",
    icon: "linkedin-in"
  }), /*#__PURE__*/React.createElement(Social, {
    href: C.medium,
    name: "Medium",
    icon: "medium"
  }))), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("header", {
    id: "home",
    className: "fade"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement(ColorPhoto, {
    p: PICS.profile
  }), /*#__PURE__*/React.createElement("div", {
    className: "bubble"
  }, /*#__PURE__*/React.createElement("h1", null, C.greeting), /*#__PURE__*/React.createElement("svg", {
    className: "wave",
    width: "160",
    height: "14",
    viewBox: "0 0 160 14",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 7q13-9 26 0t26 0 26 0 26 0 26 0 26 0",
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: "3",
    strokeLinecap: "round"
  })))), /*#__PURE__*/React.createElement("p", null, C.intro, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(Flashcard, null), ".")), /*#__PURE__*/React.createElement("p", null, C.chat), /*#__PURE__*/React.createElement("a", {
    className: "btn msg",
    href: C.linkedin,
    target: "_blank",
    rel: "noopener",
    "aria-label": "Message me on LinkedIn"
  }, "Message me on ", /*#__PURE__*/React.createElement("span", {
    className: "li-logo",
    "aria-hidden": "true",
    dangerouslySetInnerHTML: {
      __html: '<i class="fa-brands fa-linkedin"></i>'
    }
  }))), /*#__PURE__*/React.createElement(Section, {
    id: "about",
    title: "About Me"
  }, /*#__PURE__*/React.createElement("div", {
    className: "about"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, about())), /*#__PURE__*/React.createElement("img", {
    className: "about-photo",
    src: PICS.hover.src,
    alt: PICS.hover.alt,
    style: {
      objectPosition: PICS.hover.position
    }
  }))), /*#__PURE__*/React.createElement(Section, {
    id: "work",
    title: "Experience"
  }, /*#__PURE__*/React.createElement(Tabs, {
    label: "Experience",
    items: C.work
  }), /*#__PURE__*/React.createElement(Photos, {
    label: "work",
    imgs: PICS.work.length ? PICS.work : undefined
  })), /*#__PURE__*/React.createElement(Section, {
    id: "education",
    title: "Education"
  }, /*#__PURE__*/React.createElement("div", {
    className: "school"
  }, /*#__PURE__*/React.createElement("div", {
    className: "campus"
  }, /*#__PURE__*/React.createElement("img", {
    src: CAMPUS.src,
    alt: CAMPUS.alt,
    style: {
      objectPosition: CAMPUS.position
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("h3", null, C.school), /*#__PURE__*/React.createElement("div", null, C.degree), /*#__PURE__*/React.createElement("div", null, C.concentration), /*#__PURE__*/React.createElement("small", null, C.schoolDates))), /*#__PURE__*/React.createElement(Photos, {
    label: "education",
    imgs: PICS.education.length ? PICS.education : undefined
  })), /*#__PURE__*/React.createElement(Section, {
    id: "certs",
    title: "Skills & Certificates"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("h3", null, "Skills"), /*#__PURE__*/React.createElement("ul", {
    className: "skills"
  }, C.skills.map((x, n) => /*#__PURE__*/React.createElement("li", {
    key: n
  }, x))), /*#__PURE__*/React.createElement("h3", null, "Certificates"), C.certificates.length ? C.certificates.map((x, n) => /*#__PURE__*/React.createElement("div", {
    key: n
  }, x)) : /*#__PURE__*/React.createElement("small", null, "Coming soon"))), /*#__PURE__*/React.createElement(Social, {
    href: C.linkedin,
    name: "LinkedIn",
    icon: "linkedin-in"
  }), /*#__PURE__*/React.createElement(Social, {
    href: C.medium,
    name: "Medium",
    icon: "medium"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--mut)',
      fontSize: '.85rem',
      marginTop: '2rem'
    }
  }, "Last updated ", C.lastUpdated)));
}
const root = document.getElementById('root');
if (C) {
  document.documentElement.classList.add('js');
  ReactDOM.flushSync(() => ReactDOM.createRoot(root).render(/*#__PURE__*/React.createElement(App, null)));
} else root.textContent = 'content.js did not load. Check it for a missing quote or comma.';
