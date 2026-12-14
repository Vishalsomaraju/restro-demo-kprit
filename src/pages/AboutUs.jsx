import React from "react";
import { Award, ChefHat, Compass, Wine, MapPin, Clock } from "lucide-react";
import "./css/aboutus.css";

const pillars = [
  {
    icon: Compass,
    title: "Coastal & Farm Sourcing",
    description:
      "Every morning begins at the harbor auction and local organic growers within forty miles of our kitchen.",
  },
  {
    icon: ChefHat,
    title: "Balanced Repertoire",
    description:
      "Equal dedication to twenty botanical plates and twenty ocean & fire classics, crafted on separate stations.",
  },
  {
    icon: Wine,
    title: "Low-Intervention Cellar",
    description:
      "Over 140 coastal whites, skin-contact macerations, and cellar-aged reds curated to elevate mineral-rich dishes.",
  },
];

const leadership = [
  {
    role: "Executive Chef",
    name: "Julian Mercer",
    note: "Formerly coastal tasting kitchens in Lisbon & San Francisco.",
  },
  {
    role: "Head of Botanicals & Pastry",
    name: "Elena Rostova",
    note: "Specializing in wood-fired produce, ferments, and citrus patisserie.",
  },
  {
    role: "Beverage Director",
    name: "Marcus Vance",
    note: "Certified sommelier focusing on maritime vineyards and aperitifs.",
  },
];

function AboutUs() {
  return (
    <div className="about-page">
      <section className="about-header">
        <p className="about-eyebrow">Our Story &amp; Craft</p>
        <h1 className="about-title">
          About <span className="about-title-italic">Coral Cove</span>
        </h1>
        <p className="about-lead">
          Founded on the belief that coastal dining should feel effortless yet
          unforgettable, Coral Cove brings together raw bar precision,
          open-hearth cooking, and serene architectural warmth.
        </p>
      </section>

      <section className="about-section">
        <div className="about-split-grid">
          <div className="about-split-img-col">
            <div className="about-media">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85"
                alt="Coral Cove dining table and linen setting"
                className="about-img"
              />
            </div>
          </div>

          <div className="about-split-text-col">
            <div className="about-est-pill">
              <Award size={14} />
              <span>Est. 2021 &bull; Harbor Promenade</span>
            </div>
            <h2 className="about-heading">
              Bold culinary{" "}
              <span className="about-title-italic">solutions</span>
            </h2>
            <p className="about-copy">
              Our dining room pairs natural limestone, warm linen, and quiet
              hospitality. Whether you arrive for chilled oysters at the marble
              counter or a multi-course botanical tasting on the terrace, every
              plate is composed to order.
            </p>
            <div className="about-meta-list">
              <div className="about-meta-item">
                <MapPin size={16} className="about-meta-icon" />
                <span>418 Harbor Promenade, Coastal District</span>
              </div>
              <div className="about-meta-item">
                <Clock size={16} className="about-meta-icon" />
                <span>Tuesday – Sunday, 12:00 PM – 11:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-pillars-band">
        <div className="about-section">
          <div className="about-pillars-grid">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="about-pillar-card">
                  <div className="about-pillar-icon">
                    <Icon size={16} />
                  </div>
                  <h3 className="about-pillar-title">{pillar.title}</h3>
                  <p className="about-copy">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-team-head">
          <p className="about-eyebrow">The Kitchen</p>
          <h2 className="about-heading">
            Culinary <span className="about-title-italic">leadership</span>
          </h2>
        </div>

        <div className="about-team-list">
          {leadership.map((person) => (
            <div key={person.name} className="about-team-row">
              <span className="about-team-role">{person.role}</span>
              <span className="about-team-name">{person.name}</span>
              <span className="about-team-note">{person.note}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
