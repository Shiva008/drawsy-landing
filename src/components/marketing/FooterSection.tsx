import Image from "next/image";

/** Frame 160 — mascot and clouds under the closing card. */
export function FooterSection() {
  return (
    <footer className="landing-footer" id="resources">
      <div className="landing-footer-frame">
        {/* Clip just inside the PNG's discolored alpha fringe in its native coordinates. */}
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <defs>
            <clipPath id="footer-mascot-edge" clipPathUnits="objectBoundingBox">
              <path transform={`scale(${1 / 3268} ${1 / 2408})`} d="
                M0 2408 Q66 2170 405 1903
                C421 1430 670 977 1014 764
                Q1060 624 1216 549 Q1326 423 1450 360
                C1538 180 1680 65 1850 65
                C2060 65 2226 185 2276 380
                Q2318 399 2348 440 Q2390 450 2448 492
                C2607 413 2840 516 2846 741
                C2846 903 2750 991 2601 1026
                Q2874 1420 2888 1903 Q3180 2150 3268 2408 Z" />
            </clipPath>
          </defs>
        </svg>
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="(max-width: 640px) 47vw, min(35vw, 19vw + 231px)"
          className="landing-footer-cloud landing-footer-cloud-left"
        />
        <Image
          src="/assets/plans-cloud.png"
          alt=""
          width={1088}
          height={1336}
          sizes="(max-width: 640px) 51vw, min(40vw, 21vw + 274px)"
          className="landing-footer-cloud landing-footer-cloud-right"
        />
        <Image
          src="/assets/footer-orange-mascot.png"
          alt=""
          width={3268}
          height={2408}
          sizes="(max-width: 640px) 82vw, min(57vw, 26vw + 446px)"
          className="landing-footer-mascot"
        />
      </div>
    </footer>
  );
}
