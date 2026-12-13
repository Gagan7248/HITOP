
(function () {
  async function initAcademySlides() {
    const layout = document.querySelector("#academy-course-layout");
    const deck = document.querySelector("#academy-slide-deck");
    const topicList = document.querySelector("#academy-topic-list");

    if (!layout || !deck || !topicList) return;
    if (deck.dataset.initialized === "true") return;
    if (deck.dataset.loading === "true") return;

    deck.dataset.loading = "true";

    try {
      // Load automatically generated folder manifest.
const manifestUrl = new URL(
  "academy-manifest.json",
  window.location.href
);

      const response = await fetch(manifestUrl);

      if (!response.ok) {
        throw new Error("Academy manifest not found.");
      }

      const manifest = await response.json();
      const chapters = manifest.chapters || [];

      if (!chapters.length) {
        throw new Error("No chapters or topics found.");
      }

      topicList.replaceChildren();

      let slides = [];
      let currentSlide = 0;

      // Create slide navigation controls.
      const controls = document.createElement("div");
      controls.className = "academy-slide-controls";

      controls.innerHTML = `
        <button type="button" data-action="previous">Previous</button>
        <div class="academy-slide-counter" aria-live="polite"></div>
        <button type="button" data-action="next">Next</button>
        <button type="button" data-action="fullscreen">Full Screen</button>
      `;

      const counter = controls.querySelector(
        ".academy-slide-counter"
      );
      const previous = controls.querySelector(
        '[data-action="previous"]'
      );
      const next = controls.querySelector(
        '[data-action="next"]'
      );
      const fullscreen = controls.querySelector(
        '[data-action="fullscreen"]'
      );

      function showSlide(index) {
        if (!slides.length) return;

        currentSlide = Math.max(
          0,
          Math.min(index, slides.length - 1)
        );

        slides.forEach((slide, i) => {
          slide.classList.toggle(
            "is-active",
            i === currentSlide
          );

          slide.setAttribute(
            "aria-hidden",
            String(i !== currentSlide)
          );
        });

        counter.textContent =
          `Slide ${currentSlide + 1} of ${slides.length}`;

        previous.disabled = currentSlide === 0;
        next.disabled = currentSlide === slides.length - 1;
      }

      async function openTopic(topic, selectedLink) {
        try {
          selectedLink?.classList.add("loading");

          const loadedSlides = await Promise.all(
            topic.slides.map(async slide => {
              const slideUrl = new URL(
                slide.url,
                manifestUrl
              );

              const result = await fetch(slideUrl);

              if (!result.ok) {
                throw new Error(
                  `Could not load ${slide.url}`
                );
              }

              return await result.text();
            })
          );

          slides = loadedSlides.map(content => {
            const section = document.createElement("section");
            section.className = "academy-slide";
            section.innerHTML = content;
            return section;
          });

          currentSlide = 0;
          deck.replaceChildren(...slides, controls);

          showSlide(0);

          topicList
            .querySelectorAll(".academy-topic-item")
            .forEach(item => {
              item.classList.remove("active");
              item.removeAttribute("aria-current");
            });

          selectedLink?.classList.add("active");
          selectedLink?.setAttribute("aria-current", "page");

          document
            .querySelector(".academy-course-sidebar")
            ?.classList.remove("mobile-open");

        } catch (error) {
          console.error("Academy topic error:", error);
        } finally {
          selectedLink?.classList.remove("loading");
        }
      }

      // Automatically build chapters and topics.
      chapters.forEach((chapter, chapterIndex) => {
        const chapterGroup = document.createElement("details");
        chapterGroup.className = "academy-chapter-group";

        if (chapterIndex === 0) {
          chapterGroup.open = true;
        }

        const heading = document.createElement("summary");
        heading.className = "academy-topic-item";
        heading.textContent = chapter.title;

        chapterGroup.appendChild(heading);

        const topicsContainer = document.createElement("div");
        topicsContainer.className = "academy-chapter-topics";

        chapter.topics.forEach((topic, topicIndex) => {
          const link = document.createElement("a");

          link.className = "academy-topic-item";
          link.href = "#academy-slide-deck";
          link.textContent = topic.title;

          link.addEventListener("click", event => {
            event.preventDefault();
            openTopic(topic, link);
          });

          topicsContainer.appendChild(link);

          // Automatically open the first available topic.
          if (chapterIndex === 0 && topicIndex === 0) {
            openTopic(topic, link);
          }
        });

        chapterGroup.appendChild(topicsContainer);
        topicList.appendChild(chapterGroup);
      });

      // Previous and Next buttons.
      previous.addEventListener("click", () => {
        showSlide(currentSlide - 1);
      });

      next.addEventListener("click", () => {
        showSlide(currentSlide + 1);
      });

      // Fullscreen button.
      fullscreen.addEventListener("click", async () => {
        try {
          if (!document.fullscreenElement) {
            await deck.requestFullscreen();
          } else {
            await document.exitFullscreen();
          }
        } catch (error) {
          console.error("Fullscreen error:", error);
        }
      });

      // Mobile sidebar.
      const mobileButton = document.querySelector(
        ".academy-mobile-topics"
      );

      const sidebar = document.querySelector(
        ".academy-course-sidebar"
      );

      if (mobileButton && sidebar) {
        mobileButton.addEventListener("click", () => {
          sidebar.classList.toggle("mobile-open");
        });
      }

      // Keyboard navigation.
      document.addEventListener("keydown", event => {
        if (!document.body.contains(deck)) return;

        if (
          ["INPUT", "TEXTAREA", "SELECT"].includes(
            document.activeElement.tagName
          )
        ) {
          return;
        }

        if (event.key === "ArrowRight") {
          showSlide(currentSlide + 1);
        }

        if (event.key === "ArrowLeft") {
          showSlide(currentSlide - 1);
        }
      });

      deck.dataset.initialized = "true";

    } catch (error) {
      console.error("Academy initialization error:", error);
    } finally {
      deck.dataset.loading = "false";
    }
  }

  if (window.document$) {
    window.document$.subscribe(initAcademySlides);
  } else {
    document.addEventListener(
      "DOMContentLoaded",
      initAcademySlides
    );
  }
})();
