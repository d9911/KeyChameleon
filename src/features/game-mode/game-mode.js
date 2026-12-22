/**
 * Game Mode Manager for KeyChameleon
 * Handles game mode settings, statistics tracking, and popup management
 */
export class GameModeManager {
  constructor() {
    this.isGameModeActive = false;
    this.settings = {
      speedTracking: true,
      errorTracking: true,
      accuracyTracking: true,
      timeTracking: true,
    };

    this.stats = {
      startTime: null,
      totalCharacters: 0,
      correctCharacters: 0,
      errors: 0,
      wordsTyped: 0,
      sessionTime: 0,
    };

    this.elements = {};
    this.popup = null;
    this.updateInterval = null;

    this.init();
  }

  /**
   * Initialize game mode manager
   */
  init() {
    this.getDOMElements();
    this.initializeGearAnimation();
    this.loadSettings();
    this.bindEvents();
    this.updateGameModeState();
  }

  /**
   * Get DOM elements
   */
  getDOMElements() {
    this.elements = {
      gameModeBtn: document.getElementById('gameModeBtn'),
      gameModePopup: document.getElementById('gameModePopup'),
      gameModeStats: document.getElementById('gameModeStats'),
      gearAnimation: document.getElementById('gearAnimation'),

      // Settings checkboxes
      speedTracking: document.getElementById('speedTracking'),
      errorTracking: document.getElementById('errorTracking'),
      accuracyTracking: document.getElementById('accuracyTracking'),
      timeTracking: document.getElementById('timeTracking'),

      // Stats display elements
      typingSpeed: document.getElementById('typingSpeed'),
      errorsCount: document.getElementById('errorsCount'),
      accuracyPercent: document.getElementById('accuracyPercent'),
      sessionTime: document.getElementById('sessionTime'),
    };
  }

  /**
   * Initialize gear animation
   */
  initializeGearAnimation() {
    if (!this.elements.gearAnimation || !window.OnlineWebFonts_Com || !window.__Animations) {
      console.warn('Gear animation dependencies not loaded');
      return;
    }

    try {
      // Initialize the gear animation
      this.gearAnimationInstance = OnlineWebFonts_Com({
        Id: '#gearAnimation',
        Data: window.__Animations['524071'],
        Complete: () => {
          // Restart animation when complete for continuous loop
          setTimeout(() => {
            if (this.gearAnimationInstance) {
              this.gearAnimationInstance.Play();
            }
          }, 100);
        },
      });

      // Start the animation
      this.gearAnimationInstance.Play();

      console.log('Gear animation initialized successfully');
    } catch (error) {
      console.error('Failed to initialize gear animation:', error);
    }
  }

  /**
   * Bind event listeners
   */
  bindEvents() {
    if (this.elements.gameModeBtn) {
      this.elements.gameModeBtn.addEventListener('click', e => {
        e.stopPropagation();
        this.togglePopup();
      });

      // Add hover effects for animation speed
      this.elements.gameModeBtn.addEventListener('mouseenter', () => {
        this.speedUpAnimation();
      });

      this.elements.gameModeBtn.addEventListener('mouseleave', () => {
        this.normalizeAnimation();
      });
    }

    // Settings change listeners
    Object.keys(this.settings).forEach(setting => {
      const element = this.elements[setting];
      if (element) {
        element.addEventListener('change', () => {
          this.settings[setting] = element.checked;
          this.saveSettings();
          this.updateGameModeState();
        });
      }
    });

    // Close popup when clicking outside
    document.addEventListener('click', e => {
      if (this.popup && this.popup.isVisible && !this.elements.gameModePopup.contains(e.target) && !this.elements.gameModeBtn.contains(e.target)) {
        this.hidePopup();
      }
    });

    // Escape key to close popup
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this.popup && this.popup.isVisible) {
        this.hidePopup();
      }
    });
  }

  /**
   * Toggle popup visibility
   */
  togglePopup() {
    if (this.popup && this.popup.isVisible) {
      this.hidePopup();
    } else {
      this.showPopup();
    }
  }

  /**
   * Show popup with smart positioning
   */
  showPopup() {
    if (!this.elements.gameModeBtn || !this.elements.gameModePopup) return;

    const btn = this.elements.gameModeBtn;
    const popup = this.elements.gameModePopup;

    // Show popup to calculate dimensions
    popup.style.display = 'block';
    popup.style.opacity = '0';

    const btnRect = btn.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Calculate optimal position
    let left = btnRect.left;
    let top = btnRect.bottom + 8;

    // Adjust horizontal position if popup would overflow
    if (left + popupRect.width > viewportWidth - 16) {
      left = viewportWidth - popupRect.width - 16;
    }
    if (left < 16) {
      left = 16;
    }

    // Adjust vertical position if popup would overflow
    if (top + popupRect.height > viewportHeight - 16) {
      top = btnRect.top - popupRect.height - 8;
    }

    // Apply position
    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
    popup.style.opacity = '';

    // Add show class for animation
    popup.classList.add('show');

    this.popup = { isVisible: true };
  }

  /**
   * Hide popup
   */
  hidePopup() {
    if (!this.elements.gameModePopup) return;

    this.elements.gameModePopup.classList.remove('show');

    setTimeout(() => {
      this.elements.gameModePopup.style.display = 'none';
      this.popup = { isVisible: false };
    }, 200);
  }

  /**
   * Update game mode state based on settings
   */
  updateGameModeState() {
    const hasActiveSettings = Object.values(this.settings).some(setting => setting);

    if (hasActiveSettings && !this.isGameModeActive) {
      this.startGameMode();
    } else if (!hasActiveSettings && this.isGameModeActive) {
      this.stopGameMode();
    }

    this.updateStatsVisibility();
  }

  /**
   * Start game mode
   */
  startGameMode() {
    this.isGameModeActive = true;
    this.resetStats();
    this.stats.startTime = Date.now();

    // Start update interval
    this.updateInterval = setInterval(() => {
      this.updateStats();
    }, 1000);

    console.log('Game mode started');
  }

  /**
   * Stop game mode
   */
  stopGameMode() {
    this.isGameModeActive = false;

    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }

    console.log('Game mode stopped');
  }

  /**
   * Reset statistics
   */
  resetStats() {
    this.stats = {
      startTime: Date.now(),
      totalCharacters: 0,
      correctCharacters: 0,
      errors: 0,
      wordsTyped: 0,
      sessionTime: 0,
    };
    this.updateStatsDisplay();
  }

  /**
   * Update statistics visibility
   */
  updateStatsVisibility() {
    if (!this.elements.gameModeStats) return;

    if (this.isGameModeActive) {
      this.elements.gameModeStats.style.display = 'block';
    } else {
      this.elements.gameModeStats.style.display = 'none';
    }
  }

  /**
   * Track character input
   */
  trackCharacterInput(inputChar, expectedChar) {
    if (!this.isGameModeActive) return;

    this.stats.totalCharacters++;

    if (inputChar === expectedChar) {
      this.stats.correctCharacters++;
    } else {
      this.stats.errors++;
    }
  }

  /**
   * Track word completion
   */
  trackWordCompletion() {
    if (!this.isGameModeActive) return;

    this.stats.wordsTyped++;
  }

  /**
   * Update statistics
   */
  updateStats() {
    if (!this.isGameModeActive || !this.stats.startTime) return;

    this.stats.sessionTime = Math.floor((Date.now() - this.stats.startTime) / 1000);
    this.updateStatsDisplay();
  }

  /**
   * Update statistics display
   */
  updateStatsDisplay() {
    if (!this.isGameModeActive) return;

    const minutes = this.stats.sessionTime / 60;
    const wpm = minutes > 0 ? Math.round(this.stats.wordsTyped / minutes) : 0;
    const accuracy = this.stats.totalCharacters > 0 ? Math.round((this.stats.correctCharacters / this.stats.totalCharacters) * 100) : 100;

    // Update speed
    if (this.settings.speedTracking && this.elements.typingSpeed) {
      this.elements.typingSpeed.textContent = wpm;
    }

    // Update errors
    if (this.settings.errorTracking && this.elements.errorsCount) {
      this.elements.errorsCount.textContent = this.stats.errors;
    }

    // Update accuracy
    if (this.settings.accuracyTracking && this.elements.accuracyPercent) {
      this.elements.accuracyPercent.textContent = `${accuracy}%`;
    }

    // Update session time
    if (this.settings.timeTracking && this.elements.sessionTime) {
      const minutes = Math.floor(this.stats.sessionTime / 60);
      const seconds = this.stats.sessionTime % 60;
      this.elements.sessionTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
  }

  /**
   * Load settings from localStorage
   */
  loadSettings() {
    try {
      const saved = localStorage.getItem('keyChameleon_gameMode');
      if (saved) {
        const savedSettings = JSON.parse(saved);
        this.settings = { ...this.settings, ...savedSettings };
      }
    } catch (error) {
      console.warn('Failed to load game mode settings:', error);
    }

    // Update checkboxes
    Object.keys(this.settings).forEach(setting => {
      const element = this.elements[setting];
      if (element) {
        element.checked = this.settings[setting];
      }
    });
  }

  /**
   * Save settings to localStorage
   */
  saveSettings() {
    try {
      localStorage.setItem('keyChameleon_gameMode', JSON.stringify(this.settings));
    } catch (error) {
      console.warn('Failed to save game mode settings:', error);
    }
  }

  /**
   * Get current statistics
   */
  getStats() {
    return { ...this.stats };
  }

  /**
   * Check if game mode is active
   */
  isActive() {
    return this.isGameModeActive;
  }

  /**
   * Speed up gear animation on hover
   */
  speedUpAnimation() {
    if (this.gearAnimationInstance) {
      try {
        // Stop current animation and restart with faster speed
        this.gearAnimationInstance.Stop();

        // Create faster animation instance
        const fastData = JSON.parse(JSON.stringify(window.__Animations['524071']));
        // Reduce duration for faster animation
        fastData.Line.forEach(line => {
          line.Duration = Math.max(line.Duration * 0.3, 100); // 3x faster, minimum 100ms
        });

        this.gearAnimationInstance = OnlineWebFonts_Com({
          Id: '#gearAnimation',
          Data: fastData,
          Complete: () => {
            // Restart fast animation
            setTimeout(() => {
              if (this.gearAnimationInstance) {
                this.gearAnimationInstance.Play();
              }
            }, 50);
          },
        });

        this.gearAnimationInstance.Play();
      } catch (error) {
        console.warn('Failed to speed up animation:', error);
      }
    }
  }

  /**
   * Normalize gear animation speed
   */
  normalizeAnimation() {
    if (this.gearAnimationInstance) {
      try {
        // Stop current animation and restart with normal speed
        this.gearAnimationInstance.Stop();

        this.gearAnimationInstance = OnlineWebFonts_Com({
          Id: '#gearAnimation',
          Data: window.__Animations['524071'],
          Complete: () => {
            // Restart normal animation
            setTimeout(() => {
              if (this.gearAnimationInstance) {
                this.gearAnimationInstance.Play();
              }
            }, 100);
          },
        });

        this.gearAnimationInstance.Play();
      } catch (error) {
        console.warn('Failed to normalize animation:', error);
      }
    }
  }
}

// Export for use in other modules
window.GameModeManager = GameModeManager;
