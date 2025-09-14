'use client'
import Image from "next/image";
import logo from "@/public/Logo.svg";

// import LoginPage from "../LoginPage";

function Hero() {
  return (
    <div >
      {/* Top Logo */}
      <div className=" flex flex-col justify-center items-center overflow-hidden">
         <div className="relative flex justify-center items-center py-4">
          <div className="absolute -top-[400px] w-[270px] h-[690px] md:w-[520px] md:h-[690px] lg:w-[816px] lg:h-[696px] blur-3xl"
    style={{
      background: 'radial-gradient(ellipse 60% 80% at top, #1FFFA5 100%, #0a1a12 40%, #000000 100%)',
      opacity: 0.15,
      borderRadius: '50%' // ellipse er shape ke maintain korbe
    }}></div>
          <Image src={logo} className="w-[120px] h-[27px] z-40 mt-[24px]" alt="Logo" />
        </div>


        {/* Header Button */}
        <div className=" mt-10 mb-10 md:mt-20 md:mb-10 ">
          <button className="flex justify-center items-center gap-x-2 cursor-pointer w-[334px] h-[34px] rounded-full border-t border-[#1FFFA5] bg-[#192420] py-[8px] px-[16px]"
          >
          <svg className="w-4 h-4 text-[#1FFFA5]" viewBox="0 0 23 23" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M17.6562 11.7478L12.98 10.0238L11.2522 5.34375C11.1201 4.98542 10.8813 4.67621 10.5679 4.45781C10.2546 4.2394 9.88191 4.12231 9.5 4.12231C9.11808 4.12231 8.74535 4.2394 8.43205 4.45781C8.11875 4.67621 7.87993 4.98542 7.74781 5.34375L6.02375 10.0238L1.34375 11.7478C0.985417 11.8799 0.676208 12.1187 0.457806 12.432C0.239404 12.7454 0.122311 13.1181 0.122311 13.5C0.122311 13.8819 0.239404 14.2546 0.457806 14.568C0.676208 14.8813 0.985417 15.1201 1.34375 15.2522L6.02 16.9762L7.74781 21.6562C7.87993 22.0146 8.11875 22.3238 8.43205 22.5422C8.74535 22.7606 9.11808 22.8777 9.5 22.8777C9.88191 22.8777 10.2546 22.7606 10.5679 22.5422C10.8813 22.3238 11.1201 22.0146 11.2522 21.6562L12.9762 16.98L17.6562 15.2522C18.0146 15.1201 18.3238 14.8813 18.5422 14.568C18.7606 14.2546 18.8777 13.8819 18.8777 13.5C18.8777 13.1181 18.7606 12.7454 18.5422 12.432C18.3238 12.1187 18.0146 11.8799 17.6562 11.7478ZM11.7144 15.0441C11.5617 15.1003 11.423 15.1891 11.3079 15.3042C11.1928 15.4192 11.1041 15.5579 11.0478 15.7106L9.5 19.9012L7.95594 15.7106C7.89966 15.5579 7.81092 15.4192 7.69584 15.3042C7.58076 15.1891 7.44208 15.1003 7.28937 15.0441L3.09875 13.5L7.28937 11.9559C7.44208 11.8997 7.58076 11.8109 7.69584 11.6958C7.81092 11.5808 7.89966 11.4421 7.95594 11.2894L9.5 7.09875L11.0441 11.2894C11.1003 11.4421 11.1891 11.5808 11.3042 11.6958C11.4192 11.8109 11.5579 11.8997 11.7106 11.9559L15.9012 13.5L11.7144 15.0441ZM12.125 3.75C12.125 3.45163 12.2435 3.16548 12.4545 2.9545C12.6655 2.74353 12.9516 2.625 13.25 2.625H14.375V1.5C14.375 1.20163 14.4935 0.915483 14.7045 0.704505C14.9155 0.493526 15.2016 0.375 15.5 0.375C15.7984 0.375 16.0845 0.493526 16.2955 0.704505C16.5065 0.915483 16.625 1.20163 16.625 1.5V2.625H17.75C18.0484 2.625 18.3345 2.74353 18.5455 2.9545C18.7565 3.16548 18.875 3.45163 18.875 3.75C18.875 4.04837 18.7565 4.33452 18.5455 4.5455C18.3345 4.75647 18.0484 4.875 17.75 4.875H16.625V6C16.625 6.29837 16.5065 6.58452 16.2955 6.7955C16.0845 7.00647 15.7984 7.125 15.5 7.125C15.2016 7.125 14.9155 7.00647 14.7045 6.7955C14.4935 6.58452 14.375 6.29837 14.375 6V4.875H13.25C12.9516 4.875 12.6655 4.75647 12.4545 4.5455C12.2435 4.33452 12.125 4.04837 12.125 3.75ZM22.625 8.25C22.625 8.54837 22.5065 8.83452 22.2955 9.0455C22.0845 9.25647 21.7984 9.375 21.5 9.375H21.125V9.75C21.125 10.0484 21.0065 10.3345 20.7955 10.5455C20.5845 10.7565 20.2984 10.875 20 10.875C19.7016 10.875 19.4155 10.7565 19.2045 10.5455C18.9935 10.3345 18.875 10.0484 18.875 9.75V9.375H18.5C18.2016 9.375 17.9155 9.25647 17.7045 9.0455C17.4935 8.83452 17.375 8.54837 17.375 8.25C17.375 7.95163 17.4935 7.66548 17.7045 7.4545C17.9155 7.24353 18.2016 7.125 18.5 7.125H18.875V6.75C18.875 6.45163 18.9935 6.16548 19.2045 5.9545C19.4155 5.74353 19.7016 5.625 20 5.625C20.2984 5.625 20.5845 5.74353 20.7955 5.9545C21.0065 6.16548 21.125 6.45163 21.125 6.75V7.125H21.5C21.7984 7.125 22.0845 7.24353 22.2955 7.4545C22.5065 7.66548 22.625 7.95163 22.625 8.25Z" fill="currentColor"/>
</svg>
        
            <span className="text-[#B2B2B2] text-[12px] font-general font-regular ">
              Trusted by 30+ startups & entrepreneurs worldwide
            </span>
          </button>
        </div>
        {/* Heading of heeader */}
        <div className="max-w-7xl mx-auto flex flex-col justify-center items-center gap-y-4 ">
          <h1
            className="font-manrope font-bold text-[36px] md:text-[64px] lg:text-[72px]   text-center text-[#F5F5F5] leading-9 md:leading-[72px] tracking-tight md:tracking-[-4px] lg:tracking-[-4px] px-6"
          >
            Strategic Landing Pages That Convert From Just{" "}
            <span className="text-[#1FFFA5]">$200</span>
          </h1>
          <p className="font-general font-regular text-[#F5F5F5] text-center text-[12px] md:text-[18px] leading-[18px] md:leading-[26px]  px-6 md:px-32">
            Stop wasting traffic on generic pages. We deliver premium,
            conversion-focused landing pages designed, developed, and launched
            in just 5 days.
          </p>
        </div>
        <div className="my-12">
          {/* <LoginPage /> */}
        </div>
      </div>
    </div>
  );
}

export default Hero;
