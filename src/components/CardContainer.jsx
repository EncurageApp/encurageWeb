import { useState } from "react";
import { Link } from "react-router-dom";

import HomeOne from "../imgs/homeImgsRevisions/HomeOne.png";
import HomeTwo from "../imgs/homeImgsRevisions/HomeTwo.png";
import HomeThree from "../imgs/homeImgsRevisions/HomeThree.png";
import HomeFour from "../imgs/homeImgsRevisions/HomeFour.png";
import HomeFive from "../imgs/homeImgsRevisions/HomeFive.png";
import HomeSix from "../imgs/homeImgsRevisions/HomeSix.png";

const features = [
  {
    title: "Taylor Made",
    copy: "The exact tools you need, with capabilities you will not find anywhere else.",
    image: HomeOne,
    link: "/MedicationManagementTools",
    cta: "Explore Our Tools",
  },
  {
    title: "One-Stop Shop",
    copy: "Every aspect of your child’s health management at home, thoroughly addressed.",
    image: HomeTwo,
    link: "/MedicationManagementTools",
    cta: "Explore Our Tools",
  },
  {
    title: "Protects Your Family",
    copy: "Medication error risks are significantly reduced.",
    image: HomeThree,
    link: "/ChildMedicationManagement",
    cta: "Medication Error Risks",
  },
  {
    title: "Safe and Reliable",
    copy: "Nothing is more important than your child. Safety was, and continues to be, top of mind throughout development and day-to-day monitoring.",
    image: HomeFour,
  },
  {
    title: "Comprehensive",
    copy: "A variety of categories, options and variables to fit your child’s unique journey.",
    image: HomeFive,
    link: "/MedicationManagementTools",
    cta: "Explore Our Tools",
  },
  {
    title: "Easy to Use",
    copy: "A few taps and you’re done, so you can focus on caring.",
    image: HomeSix,
  },
];

export const CardContainer = () => {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const feature = features[selectedFeature];

  return (
    <div className="care-constellation">
      <div
        className="constellation-orbit"
        role="tablist"
        aria-label="Encurage benefits"
      >
        {features.map((item, index) => (
          <button
            className={`constellation-node node-${index + 1}`}
            type="button"
            role="tab"
            aria-selected={selectedFeature === index}
            aria-controls="constellation-detail"
            id={`feature-tab-${index}`}
            key={item.title}
            onClick={() => setSelectedFeature(index)}
          >
            <span className="constellation-node-image">
              <img src={item.image} alt="" />
            </span>
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      <div
        className="constellation-detail"
        id="constellation-detail"
        role="tabpanel"
        aria-labelledby={`feature-tab-${selectedFeature}`}
      >
        <div>
          <p className="constellation-count">0{selectedFeature + 1}</p>
          <h2>{feature.title}</h2>
          <p>{feature.copy}</p>
        </div>
        {feature.link ? (
          <Link className="constellation-link" to={feature.link}>
            {feature.cta}
          </Link>
        ) : null}
      </div>
    </div>
  );
};
