import Image from "next/image";

/** Frame 160 — mascot and clouds under the closing card. */
export function FooterSection() {
  return (
    <footer className="landing-footer" id="resources">
      <div className="landing-footer-frame">
        <Image
          src="/clude_price.png"
          alt=""
          width={933}
          height={467}
          className="landing-footer-cloud landing-footer-cloud-left"
          aria-hidden
        />
        <Image
          src="/clude_price.png"
          alt=""
          width={933}
          height={467}
          className="landing-footer-cloud landing-footer-cloud-right"
          aria-hidden
        />
        <Image
          src="/footer_drawsy.png"
          alt=""
          width={871}
          height={756}
          className="landing-footer-mascot"
        />
      </div>
    </footer>
  );
}
