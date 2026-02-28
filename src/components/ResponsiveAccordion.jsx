import { useEffect, useState } from "react";

function getDesktopState() {
  return window.matchMedia("(min-width: 960px)").matches;
}

export default function ResponsiveAccordion({
  id,
  summary,
  mobileDefaultOpen = false,
  children,
  className = "accordion reveal"
}) {
  const [isDesktop, setIsDesktop] = useState(() => getDesktopState());
  const [isOpen, setIsOpen] = useState(() => (getDesktopState() ? true : mobileDefaultOpen));

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 960px)");

    function handleChange(event) {
      setIsDesktop(event.matches);
      setIsOpen(event.matches ? true : mobileDefaultOpen);
    }

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, [mobileDefaultOpen]);

  function handleSummaryClick(event) {
    if (isDesktop) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    setIsOpen((current) => !current);
  }

  return (
    <details
      id={id}
      className={className}
      data-desktop-static="true"
      open={isOpen}
    >
      <summary onClick={handleSummaryClick}>{summary}</summary>
      <div className="accordion-body">{children}</div>
    </details>
  );
}
