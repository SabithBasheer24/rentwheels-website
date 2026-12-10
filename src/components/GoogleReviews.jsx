import { useEffect } from "react";

export default function GoogleReviews() {
  useEffect(() => {
    const scriptId = "elfsight-platform-script";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");

      script.id = scriptId;
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;

      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="google-reviews-section">
      <p className="eyebrow">
        <span className="bar" /> CUSTOMER REVIEWS
      </p>


      <div
        className="elfsight-app-3f4ea347-8fe6-4da3-a198-86bfc1b19c8d"
        data-elfsight-app-lazy
      />
    </section>
  );
}