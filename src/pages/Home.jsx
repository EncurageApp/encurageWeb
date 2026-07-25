import { useEffect } from "react";
import ReactGA from "react-ga4";
import { Helmet } from "react-helmet-async";
import { Link, NavLink, useLocation } from "react-router-dom";

import { AppStoreBtn } from "../components/AppStoreBtn";
import { CardContainer } from "../components/CardContainer";
import { GooglePlayBtn } from "../components/GooglePlayBtn";
import { TestimonialSlider } from "../components/TestimonialSlider";

import HomeIllustration from "../imgs/homeImgsRevisions/illustration/HomeIllustration1.png";
import HomeIllustration2 from "../imgs/homeImgsRevisions/illustration/HomeIllustration2.png";
import HomeIllustration3 from "../imgs/homeImgsRevisions/illustration/HomeIllustration3.png";
import HeroScene from "../imgs/homeRedesign/hero-scene.webp";
import SupportFamily from "../imgs/homeRedesign/support-family.webp";

const storySections = [
  {
    className: "care-story",
    title: (
      <>
        Care more.
        <br />
        Stress less.
      </>
    ),
    image: HomeIllustration,
    imageAlt: "Parent caring for a baby",
    body: (
      <>
        So many details to remember. Times to calculate. Notes to take. People
        to notify. And they’re all so important for your child’s health and
        treatment plans, yet also confusing, overwhelming, and time consuming.
        <br />
        <br />
        Whether it’s the flu, ADHD, asthma, or anything in between, you can
        safely navigate the sea of data and multitude of tasks.
        <br />
        <br />
        Your child’s medicine schedules are managed for you, specifically
        designed for children’s medicine tracking.
        <br />
        <br />
        Their symptoms, side effects, vitals, therapies and growth, easily
        tracked, stored and accessed.
        <br />
        <br />
        Their health journey, journaled and saved, providing you and your
        child’s healthcare team meaningful insights. Your family, synced and
        ready to take charge at any time through a seamless caregiving
        management system.
        <br />
        <br />
        And if a new bundle of joy has arrived, their sleep, diapers, and
        feeding (including breastfeeding, pumping, and bottle feeding) are
        conveniently tracked and saved, so you can have everything easily
        accessible in one place.
      </>
    ),
    link: "/MedicationManagementTools",
    cta: "Explore Our Tools",
  },
  {
    className: "risk-story",
    title: "Avoid the Risk of Medication Errors",
    image: HomeIllustration2,
    imageAlt: "Child medication safety illustration",
    body: (
      <>
        Children are more sensitive to medication errors, and unfortunately
        much more exposed to them as well.
        <br />
        <br />
        Multiple infections per year in their early years is a well known
        reality to every parent, which means a lot of fever reducers,
        antibiotics, and other infection treatments.
        <br />
        <br />
        Add multiple caregivers; more than one sick child in the family;
        ongoing conditions that are managed at the same time; stress and
        tiredness; and the result is a staggering rate of medication errors in
        children in the US.
        <br />
        <br />
        Read more about the unique aspects at the root of this problem, and how
        you can minimize the risk for your child with encurage.
      </>
    ),
    link: "/ChildMedicationManagement",
    cta: "Medication Error Risks",
  },
  {
    className: "story-story",
    title: "Why We Developed Encurage",
    image: HomeIllustration3,
    imageAlt: "Family health journey illustration",
    body: (
      <>
        Need is the mother of invention. Facing various challenges while
        caring for our children during sickness episodes, as well as their
        ongoing conditions, we couldn’t find a single digital tool addressing
        parents’ needs.
        <br />
        <br />
        Diving into research about childrens’ health management at home, we
        discovered the magnitude of the problem, and realized that parents need
        help.
        <br />
        <br />
        Our mission: provide each and every family with the right toolkit for
        their children’s unique health management journey.
      </>
    ),
    link: "/OurStory",
    cta: "About Us",
  },
];

const StorySection = ({ story }) => (
  <article className={`home-story ${story.className}`}>
    <div className="home-story-visual" aria-hidden="true">
      <img src={story.image} alt="" />
    </div>
    <div className="home-story-copy">
      <h2>{story.title}</h2>
      <p>{story.body}</p>
      <Link className="home-primary-link" to={story.link}>
        {story.cta}
      </Link>
    </div>
  </article>
);

export const Home = () => {
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: window.location.pathname });
  }, []);

  const { pathname, search } = useLocation();
  const canonical = `https://www.encurage.app${pathname}${search}`;

  return (
    <>
      <Helmet>
        <title>Kids Medicine Reminder App | Encurage</title>
        <meta
          name="description"
          content="Encurage is a unique kids health management and medicine reminder app, created especially for parents and caregivers"
        />
        <meta property="og:title" content="Encurage – Child Health Tracker" />
        <meta
          property="og:description"
          content="Encurage is a unique kids health management and medicine reminder app, created especially for parents and caregivers"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="http://www.encurage.app/static/media/Layer_1.d871b316b4549478f451.png"
        />
        <meta property="og:url" content="https://encurage.app/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Encurage – Child Health & Medication Tracker"
        />
        <meta
          name="twitter:description"
          content="Manage and track your child's health with Encurage, a unique kids health management app."
        />
        <meta
          name="twitter:image"
          content="http://www.encurage.app/static/media/Layer_1.d871b316b4549478f451.png"
        />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <div className="home-page">
        <section className="home-hero-container" aria-labelledby="home-title">
          <div className="home-hero-copy">
            <h1 id="home-title">Manage and track your child's health.</h1>
            <div className="home-hero-rhythm" aria-label="Easily. Safely. Effectively.">
              <span>Easily.</span>
              <span>Safely.</span>
              <span>Effectively.</span>
            </div>
            <div className="home-download-buttons" aria-label="Download encurage">
              <GooglePlayBtn />
              <AppStoreBtn />
            </div>
          </div>
          <div className="home-hero-image-wrap">
            <img
              className="home-hero-family"
              src={HeroScene}
              alt="Mother and daughter sharing a joyful hug"
            />
          </div>
        </section>

        <section className="home-main-intro">
          <div className="home-intro-copy">
            <p>
              Reliable, comprehensive, intuitive, all-around kids’ health
              management digital platform developed especially for parents and
              caregivers.
              <br />
              <br />
              Addressing the various, and unique aspects and challenges you
              encounter while caring for a sick child, managing a child’s
              ongoing condition, and the ever changing landscape of their
              health journeys through baby, toddler, childhood and teenage
              years.
              <br />
              <br />
              Everything you need is bundled into a digital companion, so you
              can focus on love, hugs and cuddles ❤️
            </p>
          </div>
          <CardContainer />
        </section>

        <section className="home-support-feature">
          <div className="home-support-copy">
            <h2>Always Here For You</h2>
            <p>
              Caring is 24/7, year round.
              <br />
              <br />
              Our support team is available for extended hours, and we strive
              to reply as quickly as possible.
              <br />
              <br />
              You can also browse our extensive FAQs, where we gathered helpful
              instructions and tips to help you navigate quickly and address
              your inquiries with ease. The FAQs are also available in the app,
              and can be accessed directly from your profile menu.
              <br />
              <br />
              Have any feature requests, general questions, suggestions, or
              feedback you’d like to share? We would love to hear from you. Your
              valuable input helps us keep improving encurage.
            </p>
            <Link className="home-primary-link" to="/helpcenter">
              Help Center
            </Link>
          </div>
          <img
            src={SupportFamily}
            alt="Father and daughter sharing a comforting hug"
          />
        </section>

        <section className="home-stories" aria-label="Learn more about encurage">
          {storySections.map((story) => (
            <StorySection key={story.className} story={story} />
          ))}
        </section>

        <section className="home-review-container">
          <h2>What Parents Say</h2>
          <TestimonialSlider />
        </section>

        <section className="disclaimer-container">
          <div className="disclaimer">
            <p>
              <span>IMPORTANT: </span> Encurage is here to help you track and
              manage your child's health, in accordance with the instructions
              given to you by your child's healthcare team.
              <br />
              <span>
                IT IS NOT INTENDED TO, AND DOES NOT, PROVIDE ANY KIND OF MEDICAL
                ADVICE.
              </span>
              <br />
              Always make sure you are following your child’s healthcare team
              instructions and guidelines. Please read our
              <NavLink
                to="/helpcenter/Terms"
                className="disclaimer-terms-btn"
              >
                Terms &amp; Conditions
              </NavLink>
              for complete information.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};
