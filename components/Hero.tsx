export default function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: 'url("/Asset/CAS MAP.png")' }}
    >
      {/* Dark overlay to subdue the hero image */}
      <div className="absolute inset-0 bg-black/15" />
    </section>
  );
}
