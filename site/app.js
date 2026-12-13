(() => {
  const $ = (id) => document.getElementById(id);
  const screens = document.querySelectorAll(".screen");
  const body = document.body;

  let current = 0;
  let picked = []; // lettres choisies, dans l'ordre des questions

  function show(name) {
    screens.forEach((s) => s.classList.toggle("active", s.id === "screen-" + name));
    // fond noir uniquement sur l'accueil, blanc ensuite
    body.classList.toggle("theme-dark", name === "home");
    window.scrollTo(0, 0);
  }

  function renderQuestion() {
    const q = QUESTIONS[current];
    $("progress").textContent = `Question ${current + 1} / ${QUESTIONS.length}`;
    $("question").textContent = q.text;
    $("btn-next").disabled = true;
    $("btn-next").textContent = current === QUESTIONS.length - 1 ? "Voir mon résultat" : "Suivant";

    const form = $("answers");
    form.innerHTML = "";
    q.answers.forEach((a, i) => {
      const label = document.createElement("label");
      label.className = "answer";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = String(i);
      input.addEventListener("change", () => ($("btn-next").disabled = false));
      const span = document.createElement("span");
      span.textContent = a.label;
      label.append(input, span);
      form.appendChild(label);
    });
  }

  // Lettre la plus fréquente. En cas d'égalité, on prend celle
  // des lettres à égalité qui a été choisie le plus récemment.
  function computeResult(letters) {
    const counts = {};
    letters.forEach((l) => (counts[l] = (counts[l] || 0) + 1));
    const max = Math.max(...Object.values(counts));
    for (let i = letters.length - 1; i >= 0; i--) {
      if (counts[letters[i]] === max) return letters[i];
    }
  }

  function showResult() {
    const r = RESULTS[computeResult(picked)];
    $("result-title").textContent = r.title;
    $("result-text").textContent = r.text;
    const img = $("result-img");
    img.src = r.image;
    img.alt = r.title;
    show("result");
  }

  function restart() {
    current = 0;
    picked = [];
    show("home");
  }

  document.querySelectorAll("[data-goto]").forEach((b) =>
    b.addEventListener("click", () => show(b.dataset.goto))
  );

  $("btn-start").addEventListener("click", () => {
    current = 0;
    picked = [];
    renderQuestion();
    show("quiz");
  });

  $("btn-next").addEventListener("click", () => {
    const checked = document.querySelector('input[name="answer"]:checked');
    if (!checked) return;
    picked.push(QUESTIONS[current].answers[Number(checked.value)].letter);
    current++;
    if (current < QUESTIONS.length) {
      renderQuestion();
      window.scrollTo(0, 0);
    } else {
      showResult();
    }
  });

  $("btn-restart").addEventListener("click", restart);

  // Partage : feuille de partage native du téléphone, sinon copie dans le presse-papiers
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => (t.textContent = ""), 3000);
  }

  $("btn-share").addEventListener("click", async () => {
    const title = $("result-title").textContent;
    const text = `Je suis : ${title} (${$("result-text").textContent}). Et toi, quelle Pierre qui roule es-tu ?`;
    const url = location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: "Quelle Pierre qui roule es-tu ?", text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        toast("Copié, colle-le où tu veux !");
      }
    } catch (e) {
      if (e && e.name === "AbortError") return; // l'utilisateur a fermé la feuille de partage
      toast("Impossible de partager, copie le lien du navigateur.");
    }
  });

  // Jeu expiré ?
  if (EXPIRES_AT && Date.now() > new Date(EXPIRES_AT).getTime()) {
    show("expired");
    return;
  }

  // Pré-charge les images de résultat pour un affichage instantané
  Object.values(RESULTS).forEach((r) => {
    const i = new Image();
    i.src = r.image;
  });
})();
