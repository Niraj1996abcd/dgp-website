import Logo from "../components/Logo";

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="mb-8 flex justify-center">
        <Logo size="lg" />
      </div>
      <h1 className="section-title text-center">About Desi Gift Portal</h1>
      <div className="prose prose-lg mx-auto mt-8 text-gray-600 dark:text-gray-300">
        <p>
          <strong>Desi Gift Portal (DGP)</strong> is your trusted destination for premium gifts, 
          decorations, cakes, and celebration experiences across India.
        </p>
        <p>
          Born from a passion for making every occasion special the desi way, we bring together 
          handpicked products, reliable same-day delivery in major cities, and thoughtful 
          personalization options.
        </p>
        <p>
          Whether it's a birthday, anniversary, baby shower, or just a "thinking of you" moment — 
          DGP helps you express love with style and care.
        </p>
        <h3 className="font-display text-xl font-semibold text-dark dark:text-white">Our Promise</h3>
        <ul className="list-disc pl-5">
          <li>Quality products from verified partners</li>
          <li>On-time delivery, including same-day options</li>
          <li>Easy customization and personalization</li>
          <li>Dedicated customer support</li>
        </ul>
      </div>
    </div>
  );
}
