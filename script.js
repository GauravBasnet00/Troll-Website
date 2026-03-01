// ----------------------
// Project Data
// ----------------------
const projectsData = {
  anish: [
    {
      title: "Anish's Address Book",
      image: "assets/images/A_Address_Book.png",
      description:
        "This project utilizes bash commands to replicate an address book.",
      link: "https://git.bajratechnologies.com/j-25-11/j-25-11-ror/anish-kumar-neupane/projects/address-book",
    },
    {
      title: "Anish's Figma Clone",
      image: "assets/images/Design_Clone.png",
      description: "A project cloning the design provided by mentors.",
      link: "https://j-25-11.pages.bajratechnologies.com/j-25-11-ror/anish-kumar-neupane/projects/design-challange/",
    },
    {
      title: "Flappy Bird",
      image: "assets/images/Flappy_Dragon.png",
      description: "Flappy Bird created using the HTML Canvas.",
      link: "https://j-25-11.pages.bajratechnologies.com/j-25-11-ror/anish-kumar-neupane/projects/flappy-bird/",
    },
  ],

  gaurab: [
    {
      title: "Gaurab's Address Book",
      image: "assets/images/addrbook.png",
      description:
        "A simple address book app created using bash script with CRUD features.",
      link: "#gaurab-address-book",
    },
    {
      title: "Gaurab's Static Page",
      image: "assets/images/figma_project.png",
      description:
        "Responsive static website built using HTML and CSS with media queries.",
      link: "#gaurab-static-page",
    },
    {
      title: "Bubble Shooter",
      image: "assets/images/bubble_shooter.png",
      description:
        "Bubble shooter game built using JavaScript and HTML5 Canvas.",
      link: "#gaurab-bubble-shooter",
    },
  ],

  santosh: [
    {
      title: "Santosh's Phonebook System",
      image: "assets/images/address_image.png",
      description:
        "A simple address book using Bash script with add, delete, and update.",
      link: "https://git.bajratechnologies.com/j-25-11/J-25-11-QA/santosh-bastola/address_book",
    },
    {
      title: "Santosh's Static Page",
      image: "assets/images/Static Page.png",
      description:
        "A static webpage built using HTML and CSS demonstrating layout and styling.",
      link: "https://static-page-6bf296.pages.bajratechnologies.com/",
    },
    {
      title: "Breakout Game",
      image: "assets/images/Breakout.png",
      description: "Breakout game built using HTML, CSS, and Canvas API.",
      link: "https://breakout-game-assignment-66fdd5.pages.bajratechnologies.com/",
    },
  ],
};

// ----------------------
// Function to Render Projects
// ----------------------
function renderProjects(user, rowId) {
  const row = document.getElementById(rowId);

  projectsData[user].forEach((project, index) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.id = `project-${user}-${index + 1}`; // UNIQUE ID for easy access

    card.innerHTML = `
      <img src="${project.image}" alt="${project.title}">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="button-container">
        <a href="${project.link}" class="project-link">View Project</a>
        <button class="tools-btn">Tools Used</button>
      </div>
    `;

    row.appendChild(card);
  });
}

// ----------------------
// Santosh toast
// ----------------------
function showSantoshToast() {
  const toast = document.getElementById("funny-toast");

  toast.innerHTML =
    "❌ Error 418<br><b>Legendary Profile detected!!!!!!<br>Even NASA could not handle this profile.</b>";

  toast.classList.remove("hidden");

  // reset animation if clicked rapidly
  toast.style.animation = "none";
  toast.offsetHeight; // force reflow
  toast.style.animation = "";

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2800);
}

// ----------------------
// Sounds effects
// ----------------------
let homeAudioScheduled = false;

const homeAudio = new Audio("assets/sounds/gharjanahay.mp3");
const toolsAudio = new Audio("assets/sounds/modiji.mp3");
const homeClickAudio = new Audio("assets/sounds/ghar_click.mp3"); // on Home click
const tabClickAudio = new Audio("assets/sounds/nahidabana.mp3");
const gaurabProfileAudio = new Audio("assets/sounds/nahadhoke.mp3");
// 🔊 Warning sound
const warningAudio = new Audio("assets/sounds/babujiii.mp3");
warningAudio.preload = "auto";

// ----------------------
// Profile click counters & links
// ----------------------
const profileClickCount = {
  anish: 0,
  gaurab: 0,
  santosh: 0,
};

// Replace with your real links
const profileLinks = {
  anish:
    "https://j-25-11.pages.bajratechnologies.com/j-25-11-ror/anish-kumar-neupane/projects/projects-showcase/",
  gaurab: "https://portfolio-f10f26.pages.bajratechnologies.com/#",
  santosh: "https://portfolio-website-ea99e3.pages.bajratechnologies.com/",
};

// ----------------------
// Global click listener
// ----------------------
document.addEventListener("click", (e) => {
  // 🔊 Tools Used button click
  if (e.target.classList.contains("tools-btn")) {
    toolsAudio.currentTime = 0;
    toolsAudio.play();

    if (!homeAudioScheduled) {
      homeAudioScheduled = true;

      setTimeout(() => {
        homeAudio.play().catch((err) => {
          console.warn("Autoplay blocked", err);
        });
      }, 15000); // delay (30 seconds)
    }
  }

  // 🔊 Home click sound
  if (e.target.id === "home-link") {
    homeClickAudio.currentTime = 0;
    homeClickAudio.play();
  }

  // 🔊 Tab button click sound
  if (e.target.closest(".tab-button")) {
    tabClickAudio.currentTime = 0;
    tabClickAudio.play();
  }

  // ----------------------
  // Profile behavior
  // ----------------------
  const anishProfile = e.target.closest("#profile-anish");
  const gaurabProfile = e.target.closest("#profile-gaurab");
  const santoshProfile = e.target.closest("#profile-santosh");

  // 🔹 ANISH - disappear glitch for first 2 clicks, then redirect
  if (anishProfile) {
    profileClickCount.anish++;

    if (profileClickCount.anish <= 2) {
      anishProfile.classList.add("profile-glitch");

      setTimeout(() => {
        anishProfile.classList.remove("profile-glitch");
      }, 1000);
    } else {
      window.location.href = profileLinks.anish;
    }
  }

  // 🔹 GAURAB - sound for first 2 clicks, then redirect
  if (gaurabProfile) {
    profileClickCount.gaurab++;

    if (profileClickCount.gaurab <= 2) {
      gaurabProfileAudio.currentTime = 0;
      gaurabProfileAudio.play();
    } else {
      window.location.href = profileLinks.gaurab;
    }
  }

  // 🔹 SANTOSH - toast for first 2 clicks, then redirect
  if (santoshProfile) {
    profileClickCount.santosh++;

    if (profileClickCount.santosh <= 2) {
      showSantoshToast();
    } else {
      window.location.href = profileLinks.santosh;
    }
  }
});
// ----------------------
// Populate All Rows
// ----------------------
renderProjects("anish", "row-anish");
renderProjects("gaurab", "row-gaurab");
renderProjects("santosh", "row-santosh");

// ----------------------
// Make Projects Run Away from Mouse
// ----------------------
let isShiftPressed = false;

// Helpers to reset link transforms and Shift state (for BFCache/visibility)
const resetLinks = () => {
  document.querySelectorAll(".project-link").forEach((l) => {
    l.style.transform = "translate(0, 0)";
  });
};

const resetShiftAndLinks = () => {
  isShiftPressed = false;
  resetLinks();
};

// Track shift key state
document.addEventListener("keydown", (e) => {
  if (e.key === "Shift") {
    isShiftPressed = true;
    // Ensure links are stationary while Shift is held to allow clicking
    resetLinks();
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key === "Shift") {
    isShiftPressed = false;
  }
});

// Add mousemove listener to make project buttons run away
document.addEventListener(
  "mousemove",
  (e) => {
    // Keep our flag in sync with actual Shift key state
    isShiftPressed = e.shiftKey;

    // If Shift is held, keep links stationary to allow clicking
    if (isShiftPressed) {
      resetLinks();
      return;
    }

    const projectLinks = document.querySelectorAll(".project-link");
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    projectLinks.forEach((link) => {
      const rect = link.getBoundingClientRect();
      const linkCenterX = rect.left + rect.width / 2;
      const linkCenterY = rect.top + rect.height / 2;

      const distanceX = linkCenterX - mouseX;
      const distanceY = linkCenterY - mouseY;
      const distance = Math.hypot(distanceX, distanceY);

      const threshold = 200;

      if (distance < threshold) {
        const force = (threshold - distance) / threshold;
        const moveX = (distanceX / distance) * force * 150;
        const moveY = (distanceY / distance) * force * 150;
        link.style.transform = `translate(${moveX}px, ${moveY}px)`;
      } else {
        link.style.transform = "translate(0, 0)";
      }
    });
  },
  { passive: true }
);

// Prevent clicking links when shift is not pressed
document.addEventListener(
  "click",
  (e) => {
    // Use event's actual Shift state to guard clicking
    if (!e.shiftKey && e.target.classList.contains("project-link")) {
      e.preventDefault();
      e.stopPropagation();
    }
  },
  true
);

// Reset Shift/link state when returning to page (BFCache/visibility/focus)
window.addEventListener("pageshow", resetShiftAndLinks);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") resetShiftAndLinks();
});
window.addEventListener("focus", resetShiftAndLinks);
window.addEventListener("blur", () => {
  isShiftPressed = false;
});

// ----------------------
// Tab Toggle Functionality
// ----------------------
const tabButtons = document.querySelectorAll(".tab-button");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const user = button.dataset.user;
    const row = document.getElementById(`row-${user}`);

    // Hide the row permanently (no toggle back)
    row.style.display = "none";
    button.classList.add("active");
    button.disabled = true;
  });
});

// ----------------------
// CRT Glitch Scheduler
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("crt-overlay");
  if (!overlay) return;

  let glitchTimer = null;
  let paused = document.hidden;

  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const runGlitch = () => {
    if (paused) return; // don't run if page hidden

    // Activate overlay and subtle page warp
    overlay.classList.add("active");
    document.body.classList.add("crt-warp");

    const duration = rand(200, 800);
    setTimeout(() => {
      overlay.classList.remove("active");
      document.body.classList.remove("crt-warp");
      schedule();
    }, duration);
  };

  const schedule = () => {
    if (glitchTimer) clearTimeout(glitchTimer);
    const delay = rand(3000, 7000); // every 3–7s (more frequent)
    glitchTimer = setTimeout(runGlitch, delay);
  };

  // Visibility handling: pause/resume scheduling
  const onVisibility = () => {
    paused = document.hidden;
    if (!paused) {
      schedule();
    } else if (glitchTimer) {
      clearTimeout(glitchTimer);
      glitchTimer = null;
    }
  };

  window.addEventListener("pageshow", schedule);
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("focus", () => {
    paused = false;
    schedule();
  });
  window.addEventListener("blur", () => {
    paused = true;
    if (glitchTimer) {
      clearTimeout(glitchTimer);
      glitchTimer = null;
    }
  });

  // Easter egg: press 'G' to trigger an immediate glitch
  document.addEventListener("keydown", (e) => {
    if (e.key && e.key.toLowerCase() === "g") {
      // Avoid stacking: if overlay already active, skip
      if (!overlay.classList.contains("active")) {
        runGlitch();
      }
    }
  });

  // Kick off
  schedule();
});

/*moue control*/
// script.js

function initVirtualCursor() {
  // Get references to elements
  const virtualCursor = document.getElementById("virtual-cursor");

  // Hide the real cursor
  document.body.style.cursor = "none";

  // Variables to track previous position for speed detection
  let prevInvertedX = null;
  let prevInvertedY = null;

  // Warning system variables
  let warningCount = 3;
  let isRandomized = false;
  let warningInProgress = false; // To prevent overlapping warnings
  let phase = 0; // Phase for direction changes: 0=top-bottom, 1=left-right, 2=right-left, 3=bottom-top, 4+=random

  // Function to show warning with red screen blips (3 times) and text
  function showWarning(remaining) {
    if (warningInProgress) return; // Prevent overlapping
    warningInProgress = true;

    warningAudio.currentTime = 0;
    warningAudio.play().catch((err) => {
      console.warn("Warning sound blocked:", err);
    });

    // Function to create a red blip
    function createRedBlip() {
      const blip = document.createElement("div");
      blip.style.position = "fixed";
      blip.style.top = "0";
      blip.style.left = "0";
      blip.style.width = "100%";
      blip.style.height = "100%";
      blip.style.backgroundColor = "red";
      blip.style.opacity = "0.8";
      blip.style.zIndex = "10000";
      blip.style.pointerEvents = "none";
      document.body.appendChild(blip);

      // Fade out blip quickly
      setTimeout(() => {
        blip.style.transition = "opacity 0.2s";
        blip.style.opacity = "0";
        setTimeout(() => document.body.removeChild(blip), 200);
      }, 100);
    }

    // Blip 3 times with short intervals
    for (let i = 0; i < 3; i++) {
      setTimeout(createRedBlip, i * 300); // 300ms between blips
    }

    // Create warning text after blips
    setTimeout(() => {
      const warningText = document.createElement("div");
      warningText.textContent = `WARNINGS REMAINING: ${remaining}`;
      warningText.style.position = "fixed";
      warningText.style.top = "50%";
      warningText.style.left = "50%";
      warningText.style.transform = "translate(-50%, -50%)";
      warningText.style.fontSize = "48px";
      warningText.style.fontWeight = "bold";
      warningText.style.color = "pink"; // White text on red background
      warningText.style.zIndex = "10001";
      warningText.style.pointerEvents = "none";
      warningText.style.textAlign = "center";
      warningText.style.fontFamily = "monospace"; // Block-like letters
      document.body.appendChild(warningText);

      // Remove text after 2 seconds
      setTimeout(() => {
        if (document.body.contains(warningText)) {
          document.body.removeChild(warningText);
        }
        warningInProgress = false; // Allow next warning
      }, 2000);
    }, 900); // After blips (3*300ms)
  }

  // Function to apply direction change based on phase
  function applyDirectionChange() {
    document.body.style.display = "flex";
    document.body.style.flexDirection =
      ["column", "row", "row-reverse", "column-reverse"][phase] || "column";
    document.body.style.flexWrap = "wrap";
    document.body.style.alignItems = "flex-start";
    document.body.style.justifyContent = "flex-start";
    document.body.style.height = "100vh";
    document.body.style.width = "100vw";
    document.body.style.transition = "all 0.5s ease";
  }

  // Function to randomize the website chaotically (initial randomization at warning 0: start with top to bottom)
  function randomizeWebsite() {
    isRandomized = true;
    phase = 0; // Start with top to bottom
    applyDirectionChange();

    // Apply initial alterations to elements
    const elements = document.querySelectorAll("*");
    elements.forEach((el) => {
      if (el.id === "virtual-cursor") return; // Skip virtual cursor
      applyRandomAlterations(el);
    });

    // Add fuzzy background effect
    document.body.style.background = `radial-gradient(circle, rgba(${
      Math.random() * 255
    },${Math.random() * 255},${Math.random() * 255},0.5) 0%, rgba(${
      Math.random() * 255
    },${Math.random() * 255},${Math.random() * 255},0.5) 100%)`;
    document.body.style.filter = "blur(2px)";
  }

  // Function to apply random alterations to an element (layout changes: position, size, orientation, etc.)
  function applyRandomAlterations(el) {
    const randomRotate = Math.random() * 360;
    const randomScale = 0.1 + Math.random() * 3; // Scale between 0.1 and 3.1
    const randomTranslateX = (Math.random() - 0.5) * 500; // -250 to 250 px
    const randomTranslateY = (Math.random() - 0.5) * 500;
    const randomHue = Math.random() * 360;
    const randomSaturation = 50 + Math.random() * 50; // 50-100%
    const randomLightness = 20 + Math.random() * 60; // 20-80%
    const randomOpacity = 0.3 + Math.random() * 0.7; // 0.3-1
    const randomFontSize = 8 + Math.random() * 32; // 8-40px
    const fonts = [
      "Arial",
      "Verdana",
      "Times New Roman",
      "Courier New",
      "Georgia",
      "Comic Sans MS",
    ];
    const randomFont = fonts[Math.floor(Math.random() * fonts.length)];

    el.style.transform = `rotate(${randomRotate}deg) scale(${randomScale}) translate(${randomTranslateX}px, ${randomTranslateY}px)`;
    el.style.filter = `hue-rotate(${randomHue}deg) saturate(${randomSaturation}%) brightness(${randomLightness}%)`;
    el.style.opacity = randomOpacity;
    el.style.fontSize = `${randomFontSize}px`;
    el.style.fontFamily = randomFont;
    el.style.transition = "all 0.5s ease";

    // Do not alter text content
  }

  // Function to apply random placement (for phase 4+)
  function applyRandomPlacement(el) {
    // Get element dimensions (approximate if not rendered)
    const elWidth = el.offsetWidth || 100;
    const elHeight = el.offsetHeight || 50;

    // Random position within the viewport, ensuring the element stays fully within the window frame
    const maxX = window.innerWidth - elWidth;
    const maxY = window.innerHeight - elHeight;
    const randomX = Math.max(0, Math.random() * Math.max(0, maxX));
    const randomY = Math.max(0, Math.random() * Math.max(0, maxY));

    el.style.position = "absolute";
    el.style.left = `${randomX}px`;
    el.style.top = `${randomY}px`;
    el.style.transform = ""; // Reset transform for clean placement
    el.style.transition = "all 0.5s ease";

    // Keep other alterations (color, opacity, font) to maintain functionality
    const randomHue = Math.random() * 360;
    const randomSaturation = 50 + Math.random() * 50;
    const randomLightness = 20 + Math.random() * 60;
    const randomOpacity = 0.5 + Math.random() * 0.5; // Keep opacity higher for visibility and functionality
    const randomFontSize = 12 + Math.random() * 20; // Reasonable font size
    const fonts = [
      "Arial",
      "Verdana",
      "Times New Roman",
      "Courier New",
      "Georgia",
      "Comic Sans MS",
    ];
    const randomFont = fonts[Math.floor(Math.random() * fonts.length)];

    el.style.filter = `hue-rotate(${randomHue}deg) saturate(${randomSaturation}%) brightness(${randomLightness}%)`;
    el.style.opacity = randomOpacity;
    el.style.fontSize = `${randomFontSize}px`;
    el.style.fontFamily = randomFont;

    // Ensure elements remain interactive by not setting pointer-events to none or other blocking styles
  }

  // Function to reset to normal
  function resetToNormal() {
    warningCount = 3;
    isRandomized = false;
    phase = 0;
    const elements = document.querySelectorAll("*");
    elements.forEach((el) => {
      el.style.transform = "";
      el.style.filter = "";
      el.style.opacity = "";
      el.style.fontSize = "";
      el.style.fontFamily = "";
      el.style.transition = "";
      el.style.position = "";
      el.style.left = "";
      el.style.top = "";
    });
    document.body.style.background = "";
    document.body.style.filter = "";
    document.body.style.display = "";
    document.body.style.flexDirection = "";
    document.body.style.flexWrap = "";
    document.body.style.alignItems = "";
    document.body.style.justifyContent = "";
    document.body.style.height = "";
    document.body.style.width = "";
    document.body.style.transform = "";
  }

  // Function to update cursor position (inverted)
  function updateCursorPosition(e) {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    // Invert the coordinates: if mouse moves right, cursor moves left, etc.
    const invertedX = screenWidth - e.clientX;
    const invertedY = screenHeight - e.clientY;

    // Calculate distance moved
    if (prevInvertedX !== null && prevInvertedY !== null) {
      const deltaX = invertedX - prevInvertedX;
      const deltaY = invertedY - prevInvertedY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance > 40 && !isRandomized && !warningInProgress) {
        showWarning(warningCount);
        warningCount--;
        if (warningCount < 0) {
          setTimeout(randomizeWebsite, 2000); // Delay randomization by 2 seconds after last warning
        }
      } else if (isRandomized && distance > 45) {
        // Cycle through phases on fast movements
        phase++;
        if (phase < 4) {
          applyDirectionChange();
        } else {
          // For phase 4+, switch to random placement
          document.body.style.display = ""; // Remove flex
          document.body.style.flexDirection = "";
          document.body.style.flexWrap = "";
          document.body.style.alignItems = "";
          document.body.style.justifyContent = "";
          document.body.style.height = "";
          document.body.style.width = "";

          // Apply random placement to elements
          const elements = document.querySelectorAll("*");
          elements.forEach((el) => {
            if (el.id === "virtual-cursor") return;
            applyRandomPlacement(el);
          });
        }

        // Also rotate screen clockwise
        const currentRotation = parseFloat(
          document.body.style.transform.match(/rotate\(([^)]+)deg\)/)?.[1] || 0
        );
        const newRotation = currentRotation + 10; // Rotate 10deg clockwise
        document.body.style.transform = `rotate(${newRotation}deg)`;
      }
    }

    // Update previous position
    prevInvertedX = invertedX;
    prevInvertedY = invertedY;

    virtualCursor.style.left = invertedX + "px";
    virtualCursor.style.top = invertedY + "px";
  }

  // Function to simulate mouse event at inverted position on document
  function simulateMouseEvent(originalEvent, eventType) {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const invertedX = screenWidth - originalEvent.clientX;
    const invertedY = screenHeight - originalEvent.clientY;

    const simulatedEvent = new MouseEvent(eventType, {
      bubbles: true,
      cancelable: true,
      clientX: invertedX,
      clientY: invertedY,
      button: originalEvent.button,
      ctrlKey: originalEvent.ctrlKey,
      altKey: originalEvent.altKey,
      shiftKey: originalEvent.shiftKey,
      metaKey: originalEvent.metaKey,
    });

    // Mark the event as simulated to prevent recursion
    simulatedEvent.isSimulated = true;

    // Dispatch the event on the document
    document.dispatchEvent(simulatedEvent);
  }

  // Mouse move event - update virtual cursor and simulate mousemove for selection (skip if simulated)
  document.addEventListener("mousemove", (e) => {
    if (e.isSimulated) return; // Prevent processing simulated events
    updateCursorPosition(e);
    simulateMouseEvent(e, "mousemove");
  });

  // Mouse down event - simulate mousedown at inverted position (skip if simulated)
  document.addEventListener("mousedown", (e) => {
    if (e.isSimulated) return; // Prevent processing simulated events
    simulateMouseEvent(e, "mousedown");
  });

  // Mouse up event - simulate mouseup at inverted position (skip if simulated)
  document.addEventListener("mouseup", (e) => {
    if (e.isSimulated) return; // Prevent processing simulated events
    simulateMouseEvent(e, "mouseup");
  });

  // Click event on document - directly trigger click on target element at inverted position (skip if simulated)
  document.addEventListener("click", (e) => {
    if (e.isSimulated) return; // Prevent processing simulated events

    // Calculate inverted position
    const invertedX = window.innerWidth - e.clientX;
    const invertedY = window.innerHeight - e.clientY;

    // Temporarily disable pointer events on virtual cursor to get the element underneath
    virtualCursor.style.pointerEvents = "none";
    const targetElement = document.elementFromPoint(invertedX, invertedY);
    virtualCursor.style.pointerEvents = "auto";

    if (targetElement) {
      // Create a new click event with the Shift key state preserved
      const clickEvent = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window,
        clientX: invertedX,
        clientY: invertedY,
        shiftKey: e.shiftKey,
        ctrlKey: e.ctrlKey,
        altKey: e.altKey,
        metaKey: e.metaKey,
        button: e.button
      });
      
      // Mark as simulated to prevent recursion
      clickEvent.isSimulated = true;
      
      // Dispatch the event instead of calling click() directly
      targetElement.dispatchEvent(clickEvent);
    }
  });

  // Keydown event - reset on Control key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Control") {
      resetToNormal();
    }
  });

  // Initial setup: ensure virtual cursor is positioned correctly
  // Set initial position to center
  const initialX = window.innerWidth / 2;
  const initialY = window.innerHeight / 2;
  virtualCursor.style.left = initialX + "px";
  virtualCursor.style.top = initialY + "px";

  // Initialize previous position
  prevInvertedX = initialX;
  prevInvertedY = initialY;

  // Ensure virtual cursor is on top
  virtualCursor.style.zIndex = "9999";
}

// Call the function to in
