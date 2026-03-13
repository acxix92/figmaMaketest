import clsx from "clsx";
import svgPaths from "./svg-lvjarps4gu";
import imgEllipse5 from "figma:asset/ea8bbec4607cb8a7601aed296bcfbc7a2d50cb2f.png";
import imgLucidOriginAMysteriousWomanWearingAGlossyBlackLatexT111 from "figma:asset/d72b93b839d856f02a8251d13231b9771081d28c.png";
import imgMainImage from "figma:asset/5198ba35cffabaf9e553a3f8a02ae3c5208d3dea.png";
type RightSideHelper1Props = {
  additionalClassNames?: string;
};

function RightSideHelper1({ children, additionalClassNames = "" }: React.PropsWithChildren<RightSideHelper1Props>) {
  return (
    <div style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties} className={clsx("absolute flex items-center justify-center w-0", additionalClassNames)}>
      <div className="flex-none rotate-90">{children}</div>
    </div>
  );
}
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={additionalClassNames}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
        {children}
      </svg>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return <Wrapper1 additionalClassNames={clsx("absolute size-[35px]", additionalClassNames)}>{children}</Wrapper1>;
}
type LayerProps = {
  additionalClassNames?: string;
};

function Layer({ children, additionalClassNames = "" }: React.PropsWithChildren<LayerProps>) {
  return (
    <Wrapper1 additionalClassNames={clsx("absolute", additionalClassNames)}>
      <g id="Layer_1">{children}</g>
    </Wrapper1>
  );
}
type RightSideHelperProps = {
  additionalClassNames?: string;
};

function RightSideHelper({ additionalClassNames = "" }: RightSideHelperProps) {
  return (
    <div className={clsx("absolute left-[1826px] size-[20px]", additionalClassNames)}>
      <div className="absolute inset-[-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <circle cx="11" cy="11" id="Ellipse 13" r="10.5" stroke="var(--stroke-0, white)" />
        </svg>
      </div>
    </div>
  );
}
type RightSideImageProps = {
  additionalClassNames?: string;
};

function RightSideImage({ additionalClassNames = "" }: RightSideImageProps) {
  return (
    <div className={clsx("absolute size-[57px] top-[224px]", additionalClassNames)}>
      <div className="absolute inset-[-1.75%]">
        <img alt="" className="block max-w-none size-full" height="59" src={imgEllipse5} width="59" />
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-gradient-to-r from-[#171717] from-[0.521%] relative size-full to-[#131313]">
      <div className="absolute contents left-[80px] top-[35px]" data-name="Main Text">
        <p className="absolute font-['Race_Sport:Regular',sans-serif] leading-[normal] left-[97px] not-italic text-[250px] text-white top-[190px] whitespace-nowrap">CAST</p>
        <p className="absolute font-['Race_Sport:Regular',sans-serif] leading-[normal] left-[97px] not-italic text-[250px] text-white top-[389px] whitespace-nowrap">BLACK</p>
        <p className="absolute font-['Sarala:Bold',sans-serif] leading-[normal] left-[104px] not-italic text-[28px] text-white top-[596px] whitespace-nowrap">WELCOME TO AURN</p>
        <div className="absolute font-['Sarala:Bold',sans-serif] leading-[normal] left-[104px] not-italic text-[18px] text-white top-[648px] whitespace-nowrap whitespace-pre">
          <p className="mb-0">{`Join a new era  were immersive gameplay and `}</p>
          <p className="mb-0">{`blockchain innovative collide. Unlock exclusive `}</p>
          <p>NFT assets and elevate your gaming experince.</p>
        </div>
        <div className="absolute h-[58px] left-[104px] rounded-[40px] top-[769px] w-[368px]">
          <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[42px]" />
        </div>
        <p className="absolute font-['Sarala:Regular',sans-serif] leading-[normal] left-[131px] not-italic text-[18px] text-white top-[783px] whitespace-nowrap">Discover More</p>
        <div className="absolute contents left-[80px] top-[35px]" data-name="Top Header">
          <div className="absolute h-[18px] left-[80px] top-[42px] w-[24px]">
            <div className="absolute inset-[-27.78%_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 23">
                <g id="Group 1">
                  <line id="Line 1" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="5" x1="2.5" x2="21.5" y1="2.5" y2="2.5" />
                  <line id="Line 2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="5" x1="2.5" x2="21.5" y1="20.5" y2="20.5" />
                  <line id="Line 3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="5" x1="2.5" x2="21.5" y1="11.5" y2="11.5" />
                </g>
              </svg>
            </div>
          </div>
          <p className="absolute font-['Race_Sport:Regular',sans-serif] leading-[normal] left-[169px] not-italic text-[16px] text-white top-[42px] whitespace-nowrap">CAST BLACK</p>
          <Wrapper additionalClassNames="left-[1818px] top-[35px]">
            <g id="Group 3">
              <circle cx="17.5" cy="17.5" id="Ellipse 1" r="17" stroke="var(--stroke-0, white)" />
              <circle cx="17.5001" cy="17.5" id="Ellipse 2" r="12.7317" stroke="var(--stroke-0, white)" />
              <circle cx="17.9268" cy="17.9268" id="Ellipse 3" r="8.03659" stroke="var(--stroke-0, white)" />
            </g>
          </Wrapper>
          <div className="absolute contents font-['Race_Sport:Regular',sans-serif] leading-[normal] left-[1067px] not-italic text-[16px] text-white top-[45px] whitespace-nowrap">
            <p className="absolute left-[1067px] top-[45px]">HOME</p>
            <p className="absolute left-[1172px] top-[45px]">FRAGRANCE</p>
            <p className="absolute left-[1343px] top-[45px]">COLLECTION</p>
            <p className="absolute left-[1514px] top-[45px]">ABOUT US</p>
            <p className="absolute left-[1658px] top-[45px]">GIFT SETS</p>
          </div>
        </div>
        <div className="absolute left-[416px] size-[39px] top-[778px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 39">
            <circle cx="19.5" cy="19.5" fill="var(--fill-0, white)" id="Ellipse 4" r="19.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[431px] top-[798px] w-[10px]">
        <div className="absolute inset-[-7.36px_-10%_-7.36px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14.7279">
            <path d={svgPaths.p54f2100} fill="var(--stroke-0, black)" id="Arrow 1" />
          </svg>
        </div>
      </div>
      <div className="absolute contents left-[97px] top-[977px]" data-name="Social">
        <div className="absolute h-0 left-[97px] top-[1019px] w-[395.001px]">
          <div className="absolute inset-[-7.36px_-0.25%_-7.36px_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 396.001 14.7279">
              <path d={svgPaths.p349f2b80} fill="var(--stroke-0, white)" id="Arrow 2" />
            </svg>
          </div>
        </div>
        <Layer additionalClassNames="left-[131px] size-[35px] top-[977px]">
          <path d={svgPaths.p20409c80} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2f91700} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p52a600} fill="var(--fill-0, white)" id="Vector_3" />
        </Layer>
        <Layer additionalClassNames="inset-[90.46%_88.13%_6.3%_10.05%]">
          <path d={svgPaths.p30f19900} fill="var(--fill-0, white)" id="Vector" />
        </Layer>
        <Layer additionalClassNames="inset-[90.46%_84.9%_6.3%_13.28%]">
          <path d={svgPaths.p371c9500} fill="var(--fill-0, white)" id="Vector" />
        </Layer>
        <Wrapper additionalClassNames="left-[317px] overflow-clip top-[977px]">
          <g id="Group">
            <path clipRule="evenodd" d={svgPaths.p15ba7ef0} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
          </g>
        </Wrapper>
      </div>
      <div className="absolute contents left-[1439px] top-[140px]" data-name="Right Side">
        <div className="absolute font-['Sarala:Bold',sans-serif] leading-[normal] left-[1439px] not-italic text-[18px] text-white top-[140px] tracking-[1.8px] whitespace-nowrap whitespace-pre">
          <p className="mb-0">{`Join a new era  were immersive `}</p>
          <p>gameplay and blockchain .</p>
        </div>
        <RightSideImage additionalClassNames="left-[1439px]" />
        <RightSideImage additionalClassNames="left-[1455px]" />
        <RightSideImage additionalClassNames="left-[1468px]" />
        <RightSideImage additionalClassNames="left-[1483px]" />
        <RightSideImage additionalClassNames="left-[1497px]" />
        <RightSideImage additionalClassNames="left-[1511px]" />
        <RightSideImage additionalClassNames="left-[1525px]" />
        <p className="absolute font-['Sarala:Bold',sans-serif] leading-[normal] left-[1595px] not-italic text-[16px] text-white top-[238px] tracking-[1.6px] whitespace-nowrap">Explore More</p>
        <RightSideHelper1 additionalClassNames="h-[330.006px] left-[1835.01px] top-[154px]">
          <div className="h-0 relative w-[330.006px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 330.006 3">
                <line id="Line 4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="328.506" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </RightSideHelper1>
        <RightSideHelper1 additionalClassNames="h-[270.002px] left-[1834.51px] top-[729px]">
          <div className="h-0 relative w-[270.002px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 270.002 3">
                <line id="Line 5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="268.502" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </RightSideHelper1>
        <div className="absolute left-[1826px] size-[20px] top-[530px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <circle cx="10" cy="10" fill="var(--fill-0, white)" id="Ellipse 12" r="10" />
          </svg>
        </div>
        <RightSideHelper additionalClassNames="top-[573px]" />
        <RightSideHelper additionalClassNames="top-[616px]" />
        <RightSideHelper additionalClassNames="top-[659px]" />
        <div className="absolute h-[550px] left-[1439px] rounded-[40px] top-[373px] w-[314px]" data-name="Lucid_Origin_A_mysterious_woman_wearing_a_glossy_black_latex_t_1 (1) 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[40px] size-full" src={imgLucidOriginAMysteriousWomanWearingAGlossyBlackLatexT111} />
        </div>
        <div className="absolute flex items-center justify-center left-[1571px] size-[60px] top-[618px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <div className="relative size-[60px]">
              <div className="absolute bottom-1/4 left-[12.79%] right-[12.79%] top-[8.33%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44.6559 40">
                  <path d={svgPaths.p25c5e00} fill="var(--fill-0, #D9D9D9)" id="Polygon 1" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute left-1/2 size-[920px] top-[190px]" data-name="Main Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMainImage} />
      </div>
    </div>
  );
}