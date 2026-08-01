const moreButton = document.querySelector('.more-button');
    const shareButton = document.querySelector('.share-button');
    const retryButton = document.querySelector('.retry-button');
    const shareModal = document.querySelector('.share-modal');
    const retryModal = document.querySelector('.retry-modal');
    const retryBack = document.querySelector('.retry-back');
    const retryChoice = document.querySelector('.retry-choice');
    const westernModal = document.querySelector('.western-modal');
    const westernBack = document.querySelector('.western-back');
    const westernReselect = document.querySelector('.western-reselect');
    const westernRetryModal = document.querySelector('.western-retry-modal');
    const westernRetryBack = document.querySelector('.western-retry-back');
    const westernShare = document.querySelector('.western-share');
    const westernShareModal = document.querySelector('.western-share-modal');
    const westernShareClose = document.querySelector('.western-share-close');
    const closeShare = document.querySelector('.close-share');

    const openShare = () => {
      shareModal.hidden = false;
      closeShare.focus();
    };

    const closeShareMenu = () => {
      shareModal.hidden = true;
      moreButton.focus();
    };

    const openRetry = () => {
      shareModal.hidden = true;
      retryModal.hidden = false;
      retryModal.focus();
    };

    const closeRetry = () => {
      retryModal.hidden = true;
      retryButton.focus();
    };

    const openWestern = () => {
      westernModal.hidden = false;
      westernBack.focus();
    };

    const closeWestern = () => {
      westernModal.hidden = true;
      retryChoice.focus();
    };

    const openWesternRetry = () => {
      westernRetryModal.hidden = false;
      westernRetryBack.focus();
    };

    const closeWesternRetry = () => {
      westernRetryModal.hidden = true;
      westernReselect.focus();
    };

    const openWesternShare = () => {
      westernShareModal.hidden = false;
      westernShareClose.focus();
    };

    const closeWesternShare = () => {
      westernShareModal.hidden = true;
      westernShare.focus();
    };

    moreButton.addEventListener('click', openShare);
    shareButton.addEventListener('click', openShare);
    retryButton.addEventListener('click', openRetry);
    retryBack.addEventListener('click', closeRetry);
    retryChoice.addEventListener('click', openWestern);
    westernBack.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
    westernReselect.addEventListener('click', openWesternRetry);
    westernRetryBack.addEventListener('click', closeWesternRetry);
    westernShare.addEventListener('click', openWesternShare);
    westernShareClose.addEventListener('click', closeWesternShare);

    document.querySelectorAll('[data-mood-group]').forEach((group) => {
      const options = [...group.querySelectorAll('.modal-mood')];
      options.forEach((option) => {
        option.addEventListener('click', () => {
          options.forEach((item) => {
            const selected = item === option;
            item.classList.toggle('is-selected', selected);
            item.setAttribute('aria-pressed', String(selected));
          });
        });
      });
    });
    closeShare.addEventListener('click', closeShareMenu);
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!westernShareModal.hidden) {
        closeWesternShare();
        return;
      }
      if (!westernRetryModal.hidden) {
        closeWesternRetry();
        return;
      }
      if (!westernModal.hidden) {
        closeWestern();
        return;
      }
      if (!shareModal.hidden) closeShareMenu();
      if (!retryModal.hidden) closeRetry();
    });
