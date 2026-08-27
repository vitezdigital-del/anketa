(function () {
  const survey = window.survey;
  const questions = survey && survey.questions ? survey.questions : [];

  const MESSAGE_REQUIRED = "Molimo vas da izaberete najmanje jedan odgovor.";
  const MESSAGE_OTHER = "Molimo vas da unesete odgovor za opciju „Ostalo“.";

  const els = {
    landing: document.getElementById("landing"),
    survey: document.getElementById("survey"),
    complete: document.getElementById("complete"),
    start: document.getElementById("zapocni-anketu"),
    landingTitle: document.getElementById("naslov-ankete"),
    intro: document.getElementById("uvod-ankete"),
    duration: document.getElementById("trajanje-ankete"),
    questionCount: document.getElementById("broj-pitanja"),
    progressText: document.getElementById("napredak-tekst"),
    progressPercent: document.getElementById("napredak-procenat"),
    progressBar: document.getElementById("napredak-bar"),
    progressFill: document.getElementById("napredak-ispuna"),
    stage: document.getElementById("anketa-korak"),
    questionKicker: document.getElementById("pitanje-broj"),
    questionText: document.getElementById("pitanje-tekst"),
    options: document.getElementById("opcije"),
    error: document.getElementById("greska"),
    form: document.getElementById("anketa-forma"),
    back: document.getElementById("nazad"),
    next: document.getElementById("dalje"),
    restart: document.getElementById("vrati-na-pocetak"),
    restartComplete: document.getElementById("vrati-na-pocetak-zavrsetak"),
    completeTitle: document.getElementById("naslov-zavrsetka"),
    completeMessage: document.getElementById("poruka-zavrsetka")
  };

  const STORAGE_KEY = "anketa-napredak";

  const state = {
    view: "landing",
    questionIndex: 0,
    answers: {},
    busy: false
  };

  let activeAudio = null;

  function getAnswer(questionId) {
    if (!state.answers[questionId]) {
      state.answers[questionId] = {
        selected: [],
        other: ""
      };
    }
    return state.answers[questionId];
  }

  function otherIndex(question) {
    if (!question.allowOther || !question.options || !question.options.length) {
      return -1;
    }
    return question.options.length - 1;
  }

  function isOtherOption(question, index) {
    return index !== -1 && index === otherIndex(question);
  }

  function optionId(question, index) {
    return question.id + "-opt-" + index;
  }

  function otherInputId(question) {
    return question.id + "-ostalo";
  }

  function formatPercent(number, total) {
    const value = (number / total) * 100;
    if (Number.isInteger(value)) {
      return value + "%";
    }
    return value.toFixed(1) + "%";
  }

  function persistState() {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          view: state.view,
          questionIndex: state.questionIndex,
          answers: state.answers
        })
      );
    } catch (error) {}
  }

  function clearPersistedState() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (error) {}
  }

  function sanitizeAnswers(raw) {
    const clean = {};
    if (!raw || typeof raw !== "object") {
      return clean;
    }

    Object.keys(raw).forEach(function (id) {
      const item = raw[id];
      if (!item || typeof item !== "object") {
        return;
      }

      clean[id] = {
        selected: Array.isArray(item.selected)
          ? item.selected.filter(function (value) {
              return typeof value === "string";
            })
          : [],
        other: typeof item.other === "string" ? item.other : ""
      };
    });

    return clean;
  }

  function restoreState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return;
      }

      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") {
        return;
      }

      if (data.view === "landing" || data.view === "survey" || data.view === "complete") {
        state.view = data.view;
      }

      const lastIndex = Math.max(0, questions.length - 1);
      const index = Number(data.questionIndex);
      if (Number.isInteger(index) && index >= 0) {
        state.questionIndex = Math.min(index, lastIndex);
      }

      state.answers = sanitizeAnswers(data.answers);
    } catch (error) {}
  }

  function clearRestoringClass() {
    document.documentElement.classList.remove(
      "is-restoring",
      "is-restoring-survey",
      "is-restoring-complete"
    );
  }

  function stopActiveAudio() {
    if (!activeAudio) {
      return;
    }

    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function scrollToSurvey() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function showView(name) {
    state.view = name;
    els.landing.hidden = name !== "landing";
    els.survey.hidden = name !== "survey";
    els.complete.hidden = name !== "complete";
    persistState();
  }

  function showSurvey() {
    if (!questions.length) {
      return;
    }
    showView("survey");
    renderQuestion(state.questionIndex, "none");
    scrollToSurvey();
    els.questionText.focus();
  }

  function showComplete() {
    stopActiveAudio();
    showView("complete");
    scrollToSurvey();
    els.completeTitle.focus();
  }

  function goToStart() {
    stopActiveAudio();
    state.questionIndex = 0;
    state.answers = {};
    state.busy = false;
    clearPersistedState();
    showView("landing");
    scrollToSurvey();
    if (els.start) {
      els.start.focus();
    }
  }

  function updateProgress(index) {
    const total = questions.length;
    const number = index + 1;
    const percentValue = (number / total) * 100;
    const percentLabel = formatPercent(number, total);

    els.progressText.textContent = number + " od " + total;
    els.progressPercent.textContent = percentLabel;
    els.progressBar.setAttribute("aria-valuenow", String(percentValue));
    els.progressBar.setAttribute(
      "aria-valuetext",
      "Pitanje " + number + " od " + total + ", " + percentLabel
    );
    els.progressFill.style.width = percentValue + "%";
  }

  function playStageTransition(direction) {
    if (!els.stage || direction === "none" || prefersReducedMotion()) {
      return;
    }

    els.stage.classList.remove("survey__stage--forward", "survey__stage--back");
    void els.stage.offsetWidth;
    els.stage.classList.add(
      direction === "back" ? "survey__stage--back" : "survey__stage--forward"
    );
  }

  function renderQuestion(index, direction) {
    const question = questions[index];
    const total = questions.length;
    const answer = getAnswer(question.id);

    updateProgress(index);
    playStageTransition(direction || "forward");

    els.questionKicker.textContent = "Pitanje " + (index + 1);
    els.questionText.textContent = question.question;

    els.back.disabled = index === 0;
    els.next.textContent = index === total - 1 ? "Završi anketu" : "Dalje";

    stopActiveAudio();
    clearError();
    renderOptions(question, answer);
    persistState();
  }

  function createCheckMark() {
    const box = document.createElement("span");
    box.className = "option-card__box";
    box.setAttribute("aria-hidden", "true");

    const mark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mark.setAttribute("viewBox", "0 0 16 16");
    mark.setAttribute("focusable", "false");
    const markPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    markPath.setAttribute("d", "M3.5 8.4 6.3 11.2 12.5 4.8");
    markPath.setAttribute("fill", "none");
    markPath.setAttribute("stroke", "currentColor");
    markPath.setAttribute("stroke-width", "2");
    markPath.setAttribute("stroke-linecap", "round");
    markPath.setAttribute("stroke-linejoin", "round");
    mark.append(markPath);
    box.append(mark);
    return box;
  }

  function renderAudioPlayer(question) {
    const player = document.createElement("div");
    player.className = "media-player";

    const audio = document.createElement("audio");
    audio.src = question.src;
    audio.preload = "metadata";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button--primary";
    button.textContent = "Pusti";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", "Pusti pesmu");

    function setPlaying(playing) {
      button.textContent = playing ? "Zaustavi" : "Pusti";
      button.setAttribute("aria-pressed", playing ? "true" : "false");
      button.setAttribute("aria-label", playing ? "Zaustavi pesmu" : "Pusti pesmu");
    }

    button.addEventListener("click", function () {
      if (audio.paused) {
        stopActiveAudio();
        setPlaying(false);
        audio
          .play()
          .then(function () {
            activeAudio = audio;
            setPlaying(true);
          })
          .catch(function () {
            setPlaying(false);
          });
        return;
      }

      audio.pause();
      audio.currentTime = 0;
      setPlaying(false);
      if (activeAudio === audio) {
        activeAudio = null;
      }
    });

    audio.addEventListener("ended", function () {
      setPlaying(false);
      if (activeAudio === audio) {
        activeAudio = null;
      }
    });

    player.append(audio, button);
    els.options.append(player);
  }

  function renderDisplayImage(question) {
    const figure = document.createElement("figure");
    figure.className = "media-figure";

    const image = document.createElement("img");
    image.src = question.src;
    image.alt = question.alt || "";

    figure.append(image);
    els.options.append(figure);
  }

  function renderImageChoices(question, answer) {
    question.options.forEach(function (option, index) {
      const selected = answer.selected.indexOf(option.value) !== -1;
      const card = document.createElement("div");
      card.className = "option-card option-card--photo";
      card.classList.toggle("is-selected", selected);

      const main = document.createElement("label");
      main.className = "option-card__main option-card__main--photo";

      const radio = document.createElement("input");
      radio.className = "option-card__input";
      radio.type = "radio";
      radio.id = optionId(question, index);
      radio.name = question.id;
      radio.value = option.value;
      radio.checked = selected;
      radio.addEventListener("change", function () {
        onSelectImageChoice(question, index);
      });

      const photo = document.createElement("img");
      photo.className = "option-card__photo";
      photo.src = option.image;
      photo.alt = option.alt || "";

      main.append(radio, createCheckMark(), photo);
      card.append(main);
      els.options.append(card);
    });
  }

  function onSelectImageChoice(question, index) {
    const answer = getAnswer(question.id);
    answer.selected = [question.options[index].value];

    question.options.forEach(function (option, optionIndex) {
      const card = els.options.children[optionIndex];
      const input = card && card.querySelector(".option-card__input");
      const isOn = optionIndex === index;
      if (input) {
        input.checked = isOn;
      }
      if (card) {
        card.classList.toggle("is-selected", isOn);
      }
    });

    clearError();
    persistState();
  }

  function renderOptions(question, answer) {
    els.options.replaceChildren();
    els.options.classList.remove("options--photos", "options--media");

    if (question.type === "audio") {
      els.options.classList.add("options--media");
      els.options.removeAttribute("role");
      renderAudioPlayer(question);
      return;
    }

    if (question.type === "image") {
      els.options.classList.add("options--media");
      els.options.removeAttribute("role");
      renderDisplayImage(question);
      return;
    }

    if (question.type === "image-choice") {
      els.options.classList.add("options--photos");
      els.options.setAttribute("role", "radiogroup");
      renderImageChoices(question, answer);
      return;
    }

    els.options.setAttribute("role", "group");

    const options = question.options || [];

    options.forEach(function (label, index) {
      const selected = answer.selected.indexOf(label) !== -1;
      const other = isOtherOption(question, index);
      const card = document.createElement("div");
      card.className = "option-card" + (other ? " option-card--other" : "");
      card.classList.toggle("is-selected", selected);

      const main = document.createElement("label");
      main.className = "option-card__main";

      const checkbox = document.createElement("input");
      checkbox.className = "option-card__input";
      checkbox.type = "checkbox";
      checkbox.id = optionId(question, index);
      checkbox.name = question.id;
      checkbox.value = label;
      checkbox.checked = selected;
      checkbox.addEventListener("change", function () {
        onToggleOption(question, index, checkbox.checked);
      });

      const text = document.createElement("span");
      text.className = "option-card__label";
      text.textContent = label;

      main.append(checkbox, createCheckMark(), text);
      card.append(main);

      if (other) {
        const input = document.createElement("input");
        input.className = "option-card__other";
        input.type = "text";
        input.id = otherInputId(question);
        input.placeholder = "Unesite svoj odgovor";
        input.autocomplete = "off";
        input.value = answer.other;
        input.disabled = !selected;
        input.setAttribute("aria-label", "Opišite svoj odgovor");
        input.addEventListener("input", function () {
          const current = getAnswer(question.id);
          current.other = input.value;
          persistState();
          if (input.value.trim() && !checkbox.checked) {
            checkbox.checked = true;
            onToggleOption(question, index, true);
          }
          clearError();
        });
        input.addEventListener("pointerdown", function (event) {
          if (input.disabled) {
            event.preventDefault();
            checkbox.checked = true;
            checkbox.dispatchEvent(new Event("change"));
          }
        });
        card.append(input);
      }

      els.options.append(card);
    });
  }

  function onToggleOption(question, index, checked) {
    const answer = getAnswer(question.id);
    const label = question.options[index];
    const selected = answer.selected;
    const position = selected.indexOf(label);

    if (checked && position === -1) {
      selected.push(label);
    } else if (!checked && position !== -1) {
      selected.splice(position, 1);
    }

    const card = els.options.children[index];
    if (card) {
      card.classList.toggle("is-selected", checked);
    }

    if (isOtherOption(question, index)) {
      const input = document.getElementById(otherInputId(question));
      if (input) {
        input.disabled = !checked;
        if (checked) {
          input.focus();
        }
      }
    }

    clearError();
    persistState();
  }

  function validateQuestion(question) {
    if (question.type === "audio" || question.type === "image") {
      return null;
    }

    if (!question.options || !question.options.length) {
      return null;
    }

    const answer = getAnswer(question.id);
    const otherLabelIndex = otherIndex(question);
    const otherSelected =
      otherLabelIndex !== -1 &&
      answer.selected.indexOf(question.options[otherLabelIndex]) !== -1;

    if (otherSelected && !String(answer.other || "").trim()) {
      return { message: MESSAGE_OTHER, field: "other" };
    }

    if (question.required && answer.selected.length === 0) {
      return { message: MESSAGE_REQUIRED, field: "options" };
    }

    return null;
  }

  function showError(result, question) {
    els.error.hidden = false;
    els.error.textContent = result.message;
    els.options.setAttribute("aria-invalid", "true");
    els.options.setAttribute("aria-describedby", "greska");

    if (result.field === "other") {
      const card = els.options.querySelector(".option-card--other");
      const input = document.getElementById(otherInputId(question));
      if (card) {
        card.classList.add("is-invalid");
      }
      if (input) {
        input.setAttribute("aria-invalid", "true");
        input.focus();
      }
      return;
    }

    els.error.focus();
  }

  function clearError() {
    els.error.hidden = true;
    els.error.textContent = "";
    els.options.removeAttribute("aria-invalid");
    els.options.removeAttribute("aria-describedby");

    const invalidCard = els.options.querySelector(".option-card.is-invalid");
    if (invalidCard) {
      invalidCard.classList.remove("is-invalid");
    }

    const otherInput = els.options.querySelector(".option-card__other");
    if (otherInput) {
      otherInput.removeAttribute("aria-invalid");
    }
  }

  function goBack() {
    if (state.busy || state.questionIndex === 0) {
      return;
    }

    clearError();
    state.questionIndex -= 1;
    renderQuestion(state.questionIndex, "back");
    scrollToSurvey();
    els.questionText.focus();
  }

  function goForward() {
    if (state.busy || state.view !== "survey") {
      return;
    }

    const question = questions[state.questionIndex];
    const result = validateQuestion(question);

    if (result) {
      showError(result, question);
      return;
    }

    clearError();
    state.busy = true;

    if (state.questionIndex >= questions.length - 1) {
      showComplete();
      state.busy = false;
      return;
    }

    state.questionIndex += 1;
    renderQuestion(state.questionIndex, "forward");
    scrollToSurvey();
    els.questionText.focus();
    state.busy = false;
  }

  function hydrateContent() {
    if (survey.title) {
      document.title = survey.title;
      els.landingTitle.textContent = survey.title;
    }
    if (survey.intro) {
      els.intro.textContent = survey.intro;
    }
    if (survey.duration) {
      els.duration.textContent = survey.duration;
    }
    if (survey.startLabel) {
      els.start.textContent = survey.startLabel;
    }
    if (survey.completeTitle) {
      els.completeTitle.textContent = survey.completeTitle;
    }
    if (survey.completeMessage) {
      els.completeMessage.textContent = survey.completeMessage;
    }
    els.questionCount.textContent = String(questions.length);
  }

  function revealApprovalOnScroll() {
    const el = document.getElementById("odobrenje-ankete");
    if (!el) {
      return;
    }

    if (prefersReducedMotion() || typeof IntersectionObserver !== "function") {
      el.classList.add("is-revealed");
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            el.classList.add("is-revealed");
            obs.unobserve(el);
          }
        });
      },
      {
        threshold: 0.55,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    observer.observe(el);
  }

  function init() {
    hydrateContent();
    restoreState();

    if (state.view === "survey" && questions.length) {
      showView("survey");
      renderQuestion(state.questionIndex, "none");
    } else if (state.view === "complete") {
      showView("complete");
    } else {
      showView("landing");
    }

    clearRestoringClass();
    revealApprovalOnScroll();

    els.start.addEventListener("click", showSurvey);

    els.form.addEventListener("submit", function (event) {
      event.preventDefault();
      goForward();
    });

    els.back.addEventListener("click", goBack);
    els.next.addEventListener("click", goForward);
    els.restart.addEventListener("click", goToStart);
    if (els.restartComplete) {
      els.restartComplete.addEventListener("click", goToStart);
    }
  }

  init();
})();
