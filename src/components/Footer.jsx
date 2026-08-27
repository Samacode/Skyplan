export default function Footer({ bgc = "#009688", txtc = "#fff" }) {
  return (
    <footer className={`bg-[${bgc}] py-10 mbs-30`}>
      <div
        className={`flex justify-between inline-[90%] mx-auto text-[${txtc}]`}
      >
        <div>
          <h2 className="text-2xl font-semibold">SkyPlan</h2>
        </div>

        <ul className="">
          <li>Help</li>
          <li>FAQ</li>
          <li>Customer Services</li>
          <li>How to Guides</li>
          <li>Contact Us</li>
        </ul>
      </div>
      <div className="inline-[90%] mx-auto">
        <p className={`text-[${txtc}]`}>©2026 Chrissama</p>
      </div>
    </footer>
  );
}
