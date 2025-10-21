document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("questions");
  const searchInput = document.getElementById("search");

  // Выбираем набор
  const currentSetKey = "texnologiyaQuiz";
  const sets = window.quizSets || {};
  const quizDataRaw = sets[currentSetKey];

  if (!Array.isArray(quizDataRaw)) {
    container.innerHTML =
      "<p style='color:#c00'>Ma'lumot topilmadi (texnologiyaQuiz yo‘q).</p>";
    return;
  }

  // Нормализация (если options — строки или объекты с text)
  const quizData = quizDataRaw.map(item => ({
    q: item.q || "",
    options: (item.options || []).map(o => (typeof o === "string" ? o : o.text || "")),
    answer: Number(item.answer) || 0
  }));

  function render(list) {
    container.innerHTML = "";
    list.forEach((it, idx) => {
      const el = document.createElement("div");
      el.className = "question";
      const opts = it.options
        .map((opt, i) => {
          const letter = String.fromCharCode(65 + i);
          const ok = i === it.answer ? " ✅" : "";
          return `<li>${letter}) ${opt}${ok}</li>`;
        })
        .join("");
      el.innerHTML = `
        <h2>${idx + 1}. ${it.q}</h2>
        <ul>${opts}</ul>
        <p class="correct"><b>To‘g‘ri javob:</b> ${String.fromCharCode(65 + it.answer)}) ${it.options[it.answer]}</p>
      `;
      container.appendChild(el);
    });
  }

  function filter() {
    const v = (searchInput.value || "").toLowerCase();
    render(
      quizData.filter(
        it =>
          it.q.toLowerCase().includes(v) ||
          it.options.some(o => o.toLowerCase().includes(v))
      )
    );
  }

  searchInput.addEventListener("input", filter);
  render(quizData); // стартовый рендер
});
