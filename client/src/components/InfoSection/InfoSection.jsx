const cafe = {
  Address: "Your street, your city",
  Hours: "Every day, 9 AM to 10 PM",
  Phone: "Your phone number",
  Email: "yourcafe@example.com",
};

export default function InfoSection() {
  return (
    <section id="info" className="placeholder-section" style={{ textAlign: "center" }}>
      <h1>Info</h1>
      {Object.entries(cafe).map(([label, value]) => (
        <p key={label}><strong>{label}:</strong> {value}</p>
      ))}
    </section>
  );
}