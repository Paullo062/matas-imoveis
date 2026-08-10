(function (window) {
  'use strict';

  function createState(config) {
    return { config: config, currentIndex: 0, answers: [] };
  }

  function answerQuestion(state, optionLabel) {
    if (isComplete(state)) return state;
    return {
      config: state.config,
      currentIndex: state.currentIndex + 1,
      answers: state.answers.concat([optionLabel])
    };
  }

  function isComplete(state) {
    return state.currentIndex >= state.config.questions.length;
  }

  function buildWhatsAppMessage(config, answers) {
    const lines = config.questions.map(function (q, i) {
      return q.heading + ' ' + (answers[i] || '');
    });
    return 'Olá ' + config.agentName + '! Vim da campanha ' + config.campaignLabel + '.\n' + lines.join('\n');
  }

  function buildWhatsAppLink(config, answers) {
    const text = buildWhatsAppMessage(config, answers);
    return 'https://wa.me/' + config.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function render(rootEl, state, callbacks) {
    rootEl.innerHTML = '';

    if (!isComplete(state)) {
      const q = state.config.questions[state.currentIndex];
      const wrapper = document.createElement('div');
      wrapper.className = 'quiz-step';

      const progress = document.createElement('div');
      progress.className = 'quiz-progress';
      progress.textContent = 'Pergunta ' + (state.currentIndex + 1) + ' de ' + state.config.questions.length;
      wrapper.appendChild(progress);

      if (q.tip) {
        const tip = document.createElement('p');
        tip.className = 'quiz-tip';
        tip.textContent = q.tip;
        wrapper.appendChild(tip);
      }

      const heading = document.createElement('h3');
      heading.textContent = q.heading;
      wrapper.appendChild(heading);

      const optionsWrap = document.createElement('div');
      optionsWrap.className = 'quiz-options';
      q.options.forEach(function (option) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-outline quiz-option';
        btn.textContent = option;
        btn.addEventListener('click', function () {
          state = answerQuestion(state, option);
          if (callbacks && callbacks.onAnswer) callbacks.onAnswer(q.id, option);
          render(rootEl, state, callbacks);
        });
        optionsWrap.appendChild(btn);
      });
      wrapper.appendChild(optionsWrap);
      rootEl.appendChild(wrapper);
    } else {
      const wrapper = document.createElement('div');
      wrapper.className = 'quiz-final';

      const heading = document.createElement('h3');
      heading.textContent = state.config.finalHeading;
      wrapper.appendChild(heading);

      const cta = document.createElement('a');
      cta.className = 'btn btn-primary quiz-cta';
      cta.href = buildWhatsAppLink(state.config, state.answers);
      cta.target = '_blank';
      cta.rel = 'noopener';
      cta.textContent = state.config.ctaLabel;
      cta.addEventListener('click', function () {
        if (callbacks && callbacks.onComplete) callbacks.onComplete(state.answers);
      });
      wrapper.appendChild(cta);

      const restart = document.createElement('a');
      restart.href = '#';
      restart.className = 'btn btn-outline quiz-restart';
      restart.textContent = 'Recomeçar';
      restart.addEventListener('click', function (e) {
        e.preventDefault();
        state = createState(state.config);
        render(rootEl, state, callbacks);
      });
      wrapper.appendChild(restart);

      rootEl.appendChild(wrapper);
    }
  }

  function mount(rootEl, config, callbacks) {
    const state = createState(config);
    render(rootEl, state, callbacks);
  }

  window.MatasQuiz = {
    createState: createState,
    answerQuestion: answerQuestion,
    isComplete: isComplete,
    buildWhatsAppMessage: buildWhatsAppMessage,
    buildWhatsAppLink: buildWhatsAppLink,
    mount: mount
  };
})(window);
