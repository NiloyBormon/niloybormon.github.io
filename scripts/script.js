const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
        const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
        const sectionDropdown = document.querySelector(".tab-dropdown");
const featuredProjectsLink = document.querySelector(".featured-project-link");

        function activateTab(index) {
            tabs.forEach((tab, tabIndex) => {
                const isActive = tabIndex === index;
                tab.setAttribute("aria-selected", String(isActive));
                tab.tabIndex = isActive ? 0 : -1;
                panels[tabIndex].hidden = !isActive;
            });

            sectionDropdown.value = tabs[index].classList.contains("tab-more") ? tabs[index].id : "";
            sectionDropdown.classList.toggle("has-selection", sectionDropdown.value !== "");
        }

        sectionDropdown.addEventListener("change", () => {
            const index = tabs.findIndex((tab) => tab.id === sectionDropdown.value);
            if (index !== -1) activateTab(index);
        });

        featuredProjectsLink.addEventListener("click", () => {
            const projectsTabIndex = tabs.findIndex((tab) => tab.id === "projects-tab");
            if (projectsTabIndex !== -1) {
                activateTab(projectsTabIndex);
                tabs[projectsTabIndex].focus();
            }
        });

        tabs.forEach((tab, index) => {
            tab.addEventListener("click", () => activateTab(index));
            tab.addEventListener("keydown", (event) => {
                const visibleTabs = tabs.filter((candidate) => getComputedStyle(candidate).display !== "none");
                const currentIndex = visibleTabs.indexOf(tab);
                let nextTab;
                if (event.key === "ArrowRight") nextTab = visibleTabs[(currentIndex + 1) % visibleTabs.length];
                else if (event.key === "ArrowLeft") nextTab = visibleTabs[(currentIndex - 1 + visibleTabs.length) % visibleTabs.length];
                else return;

                event.preventDefault();
                activateTab(tabs.indexOf(nextTab));
                nextTab.focus();
            });
        });
