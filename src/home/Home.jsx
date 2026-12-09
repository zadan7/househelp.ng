import React from "react";
import "./home.css";

const androidApk = "https://expo.dev/artifacts/eas/qYgC-PRM0w8WLm4tpCNb7zRvp6IDUGDx4ewFtmNRkSc.apk";

function Home() {
  return (
    <main className="landing-page">
      <section className="landing-hero">
        <div className="landing-hero-copy">
          <p className="landing-kicker">Home support for families. Paid work for househelps.</p>
          <h1>
            A little help at home can go a long way.
          </h1>
          <p className="landing-intro">
            Find help for your home or sign up for household work. Househelps
            may earn &#8358;100,000–&#8358;250,000 monthly completing chores.
            Actual earnings vary by location, availability, and jobs completed.
          </p>
          <div className="landing-actions">
            <a className="landing-button landing-button-primary" href="/request">
              Find help for your home <span aria-hidden="true">&#8599;</span>
            </a>
            <a className="landing-button landing-button-secondary" href="/Signup">
              Earn with Househelp.ng
            </a>
          </div>
          <div className="landing-download-note">
            <span className="landing-download-symbol" aria-hidden="true">
              &#8595;
            </span>
            <div>
              <strong>One app, two ways to get started</strong>
              <span>Find household help or look for paid chores</span>
            </div>
            <a href= "https://expo.dev/artifacts/eas/qYgC-PRM0w8WLm4tpCNb7zRvp6IDUGDx4ewFtmNRkSc.apk" download>
              Download
            </a>
          </div>
        </div>

        <div className="landing-visual" aria-label="Househelp.ng app preview">
          <div className="landing-visual-topline">
            <span>HOUSEHELP.NG</span>
            <span className="landing-visual-status">
              <i aria-hidden="true" /> Made for everyday life
            </span>
          </div>
          <div className="landing-app-preview">
            <div className="landing-preview-brand">
              <img src="/android-chrome-192x192.png" alt="" />
              <div>
                <strong>Househelp.ng</strong>
                <span>Support starts here.</span>
              </div>
            </div>
            <p className="landing-preview-heading">What brings you here?</p>
            <a className="landing-preview-row" href="/request">
              <span>01</span>
              <strong>I need help at home</strong>
              <b aria-hidden="true">&#8599;</b>
            </a>
            <a className="landing-preview-row" href="/Signup">
              <span>02</span>
              <strong>I am looking for work</strong>
              <b aria-hidden="true">&#8599;</b>
            </a>
            <div className="landing-preview-footer">
              <span>Home help, made human.</span>
              <span>NG</span>
            </div>
          </div>
          <p className="landing-visual-caption">
            One place for home support and new opportunities.
          </p>
        </div>
      </section>

      <section className="landing-steps" id="how-it-works">
        <div className="landing-section-heading">
          <p className="landing-kicker">A clearer way to get started</p>
          <h2>Start with what you need.</h2>
        </div>
        <div className="landing-step-list">
          <article className="landing-step">
            <span className="landing-step-number">01</span>
            <h3>Choose your path</h3>
            <p>Request home help or create a profile to look for work.</p>
          </article>
          <article className="landing-step">
            <span className="landing-step-number">02</span>
            <h3>Share the details</h3>
            <p>Tell us what kind of support or opportunity you are looking for.</p>
          </article>
          <article className="landing-step">
            <span className="landing-step-number">03</span>
            <h3>Take the next step</h3>
            <p>Continue through Househelp.ng on the web or Android app.</p>
          </article>
        </div>
      </section>

      <section className="landing-audiences" id="get-started">
        <div className="landing-audience landing-audience-home">
          <p className="landing-kicker">For households</p>
          <h2>More time for the things that matter.</h2>
          <p>
            Tell us what kind of help your home needs and start a request online.
          </p>
          <a className="landing-text-link" href="/request">
            Request househelp <span aria-hidden="true">&#8594;</span>
          </a>
        </div>
        <div className="landing-audience landing-audience-work">
          <p className="landing-kicker">For househelps</p>
          <h2>Put your skills to work.</h2>
          <p>
            Create a profile and find a place to begin your next opportunity.
          </p>
          <a className="landing-text-link" href="/Signup">
            Register for work <span aria-hidden="true">&#8594;</span>
          </a>
        </div>
      </section>

      <section className="landing-app-cta" id="download">
        <div>
          <p className="landing-kicker">Househelp.ng for Android</p>
          <h2>Good things start with a little help.</h2>
          <p>Download the app and get started from your phone.</p>
        </div>
        <a className="landing-button landing-button-light" href={androidApk} download>
          Download the Android app <span aria-hidden="true">&#8595;</span>
        </a>
      </section>

      <footer className="landing-footer">
        <a className="landing-footer-brand" href="/">
          <img src="/android-chrome-192x192.png" alt="" />
          <span>Househelp.ng</span>
        </a>
        <p>Connecting homes and people ready to help.</p>
        <span className="landing-copyright">
          &#169; {new Date().getFullYear()} Househelp.ng
        </span>
      </footer>
    </main>
  );
}

export default Home;