import { FaInstagram, FaFacebook, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import "./InfoSection.css";

const cafe = {
  name: "Your Cafe Name",
  address: "Your street, your city",
  phone: "+91 00000 00000",
  email: "yourcafe@example.com",
  hours: "Every day, 8 AM – 11 PM",
};

const socials = [
  { label: "Instagram", Icon: FaInstagram, url: "https://instagram.com/yourcafe" },
  { label: "Facebook", Icon: FaFacebook, url: "https://facebook.com/yourcafe" },
  { label: "WhatsApp", Icon: FaWhatsapp, url: "https://wa.me/910000000000" },
  { label: "Google Maps", Icon: FaMapMarkerAlt, url: "https://maps.google.com" },
];

export default function InfoSection() {
  return (
    <section id="info" className="info">
      <div className="info-content">
        <div>
          <h2>{cafe.name}</h2>
          <p>{cafe.address}</p>
          <p>{cafe.phone}</p>
          <p>{cafe.email}</p>
          <p>{cafe.hours}</p>
        </div>
        <div>
          <h2>Follow Us</h2>
          {socials.map(({ label, Icon, url }) => (
            <a key={label} href={url} target="_blank" rel="noreferrer">
              <Icon aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}