import Image from "next/image";

/** Frame 160 — mascot and clouds under the closing card. */
export function FooterSection() {
  return (
    <footer className="landing-footer" id="resources">
      <div className="landing-footer-frame">
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="(max-width: 640px) 47vw, (max-width: 1440px) 35vw, 504px"
          className="landing-footer-cloud landing-footer-cloud-left"
        />
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="(max-width: 640px) 51vw, (max-width: 1440px) 40vw, 576px"
          className="landing-footer-cloud landing-footer-cloud-right"
        />
        <Image
          src="/assets/footer-orange-mascot.png"
          alt=""
          width={3268}
          height={2408}
          sizes="(max-width: 640px) 82vw, (max-width: 1440px) 57vw, 821px"
          className="landing-footer-mascot"
        />
      </div>
    </footer>
  );
}
