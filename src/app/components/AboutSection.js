import { BRAND_NAME, BRAND_PRESENCE, BRAND_ABOUT } from "../../constants";

export default function AboutSection(props) {
  const section_id = props.id || "about";
  return (
    <section className="about-section" id={section_id}>
      <div className="container about-container">
        <div className="about-content">
          <h1>{BRAND_NAME}</h1>
          <h2>{BRAND_PRESENCE}</h2>
          <p>
            {BRAND_ABOUT}
          </p>
        </div>
        <div className="about-images">
          <div className="images-container">
            <div className="image-wrapper chef-image-1">
              <img src="/images/chefs/restaurant_chef_b.jpg" alt="Restaurant Chef" />
            </div>
            <div className="image-wrapper chef-image-2">
              <img src="/images/chefs/mario_and_adrian_1.jpg" alt="Mario and Adrian" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
