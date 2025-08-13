import React from "react";
import Image1 from "../../public/Assests/profile/01.png";
import Image2 from "../../public/Assests/icon/01.png";
import Image3 from "../../public/Assests/icon/02.png";
import Image4 from "../../public/Assests/icon/03.png";
import Image5 from "../../public/Assests/icon/04.png";
import Image6 from "../../public/Assests/icon/05.png";
import Image7 from "../../public/Assests/profile/04.jpg";
import Image8 from "../../public/Assests/profile/02.jpg";
import Image9 from "../../public/Assests/profile/03.jpg";
import Image from "next/image";
import { MdArrowForwardIos } from "react-icons/md";
const Hero = () => {
  return (
    <div>
      {/* <section className="bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950">
        <div className="container px-4 mx-auto">
          <nav className="flex justify-between items-center py-8">
            <a href="#">
              <img
                src="darkpro-assets/darkpro-logo.png"
                alt=""
                className="h-8"
              />
            </a>
            <div className="lg:hidden">
              <button
                className="block hover:text-white text-neutral-300 focus:outline-none transition-colors duration-200"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>Mobile menu</title>
                  <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
                </svg>
              </button>
            </div>
            <ul className="hidden lg:flex ml-auto mr-8 items-center w-auto space-x-8">
              <li>
                <a
                  className="text-sm hover:text-white font-medium text-neutral-300 transition-colors duration-200"
                  href="#"
                >
                  Product
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-white font-medium text-neutral-300 transition-colors duration-200"
                  href="#"
                >
                  Solutions
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-white font-medium text-neutral-300 transition-colors duration-200"
                  href="#"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-white font-medium text-neutral-300 transition-colors duration-200"
                  href="#"
                >
                  Company
                </a>
              </li>
            </ul>
            <a
              className="hidden lg:block px-4 py-2 text-sm font-semibold text-neutral-950 bg-white hover:bg-neutral-100 rounded-full transition-all duration-200 hover:shadow-lg"
              href="#"
            >
              Get Started
            </a>
          </nav>
          <div className="flex flex-wrap items-center -mx-4 mt-8 lg:mt-12 pb-20">
            <div className="w-full lg:w-1/2 px-4 mb-16 lg:mb-0">
              <div className="mb-6">
                <span className="text-sm text-neutral-400 font-medium">
                  Frequent authentication
                </span>
              </div>
              <h1 className="max-w-2xl mb-6 text-4xl md:text-5xl lg:text-6xl font-medium leading-none text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300">
                Build products that users will really love
              </h1>
              <p className="max-w-xl mb-10 text-lg leading-relaxed text-neutral-300">
                Transform your workflow with our intuitive platform designed for
                high-performing teams. Ship faster, collaborate better, and
                scale with confidence of a professional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-neutral-950 bg-white hover:bg-neutral-100 rounded-full transition-all duration-200 hover:shadow-lg group"
                  href="#"
                >
                  Get Started
                  <svg
                    className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
                <a
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white hover:text-white border border-neutral-700 hover:border-white hover:border-opacity-50 rounded-full transition-all duration-200"
                  href="#"
                >
                  Watch Demo
                </a>
              </div>
              <div className="flex items-center space-x-6 mt-12">
                <div className="text-sm text-neutral-400">
                  Trusted by 50,000+ teams
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full p-px border border-white border-opacity-20 -ml-2">
                    <img
                      src="https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=300&h=300&q=80"
                      alt=""
                      className="rounded-full"
                    />
                  </div>
                  <div className="w-8 h-8 rounded-full p-px border border-white border-opacity-20">
                    <img
                      src="https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMzIzMzB8MHwxfHNlYXJjaHw2fHxmYWNlfGVufDB8Mnx8fDE3NDg4OTE1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&w=450"
                      alt=""
                      className="rounded-full"
                    />
                  </div>
                  <div className="w-8 h-8 rounded-full p-px border border-white border-opacity-20">
                    <img
                      src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMzIzMzB8MHwxfHNlYXJjaHwxOXx8ZmFjZXxlbnwwfDJ8fHwxNzQ4ODkxNTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&w=450"
                      alt=""
                      className="rounded-full"
                    />
                  </div>
                  <div className="w-8 h-8 rounded-full p-px border border-white border-opacity-20">
                    <img
                      src="https://images.unsplash.com/photo-1506464253090-7af30fe60a71?ixlib=rb-1.2.1&ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&auto=format&fit=crop&w=300&h=300&q=80"
                      alt=""
                      className="rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 px-4">
              <div className="relative">
                <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-purple-400 to-purple-800 rounded-2xl filter blur-3xl" />
                <div className="p-1 border border-white border-opacity-20 rounded-2xl">
                  <img
                    className="relative object-cover w-full rounded-xl border border-neutral-800"
                    src="https://images.unsplash.com/photo-1524749292158-7540c2494485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzMzIzMzB8MHwxfHNlYXJjaHwxM3x8Y29tcHV0ZXIlMjB3b3JrfGVufDB8fHx8MTc0ODkzNjgyOHww&ixlib=rb-4.1.0&q=80&w=1080&w=850"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden fixed top-0 left-0 bottom-0 w-5/6 max-w-sm z-50">
          <div
            className="fixed inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 opacity-75 filter blur-3xl"
          />
          <nav className="relative flex flex-col py-6 px-6 w-full h-full bg-neutral-900 border-r border-neutral-800 overflow-y-auto">
            <div className="flex items-center mb-12">
              <a href="#" className="mr-auto">
                <img
                  src="darkpro-assets/darkpro-logo.png"
                  alt=""
                  className="h-8"
                />
              </a>
              <button >
                <svg
                  className="h-6 w-6 cursor-pointer hover:text-white text-neutral-400 transition-colors duration-200"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div>
              <ul>
                <li className="mb-1">
                  <a
                    className="block p-4 text-sm font-semibold hover:bg-neutral-800 hover:text-white rounded-lg text-neutral-300 transition-all duration-200"
                    href="#"
                  >
                    Product
                  </a>
                </li>
                <li className="mb-1">
                  <a
                    className="block p-4 text-sm font-semibold hover:bg-neutral-800 hover:text-white rounded-lg text-neutral-300 transition-all duration-200"
                    href="#"
                  >
                    Solutions
                  </a>
                </li>
                <li className="mb-1">
                  <a
                    className="block p-4 text-sm font-semibold hover:bg-neutral-800 hover:text-white rounded-lg text-neutral-300 transition-all duration-200"
                    href="#"
                  >
                    Resources
                  </a>
                </li>
                <li className="mb-1">
                  <a
                    className="block p-4 text-sm font-semibold hover:bg-neutral-800 hover:text-white rounded-lg text-neutral-300 transition-all duration-200"
                    href="#"
                  >
                    Company
                  </a>
                </li>
              </ul>
            </div>
            <div className="mt-auto">
              <div className="pt-6">
                <a
                  className="block px-6 py-3 text-sm text-center font-semibold text-neutral-950 bg-white hover:bg-neutral-100 rounded-lg transition-all duration-200"
                  href="#"
                >
                  Get Started
                </a>
              </div>
              <p className="mt-6 mb-4 text-sm text-center text-neutral-500">
                <span>© 2025 All rights reserved.</span>
              </p>
            </div>
          </nav>
        </div>
      </section> */}
      <section className="bg-hero relative overflow-hidden ">
        <div className="md:max-w-7xl mx-auto flex flex-col md:flex-row items-center px-6 py-20">
          <div className=" md:flex hidden absolute top-2/5 left-20 float-animation z-0">
            <Image
              src={Image2}
              alt="Doctor"
              className="object-cover"
              width={80}
              height={80}
            />
          </div>
          <div className=" md:flex hidden absolute top-2/3 left-1/2 float-animation z-0">
            <Image
              src={Image3}
              alt="Doctor"
              className="object-cover"
              width={80}
              height={80}
            />
          </div>
          <div className=" md:flex hidden absolute top-1/12 left-2/12 float-animation z-0">
            <Image
              src={Image6}
              alt="Doctor"
              className="object-cover"
              width={80}
              height={80}
            />
          </div>
          {/* Left Content */}
          <div className="flex-1 space-y-5 z-10">
            <div className="bg-[repeating-linear-gradient(45deg,#c7c7ff33,transparent_10px)] px-2 py-2 inline-block">
              <h1 className="text-sm md:text-[21px] font-bold text-[#565acf] px-2">
                We Provide All Health Care Solution
              </h1>
            </div>

            <h1 className="  text-2xl xl:text-[46px] 2xl:text-[55px] font-extrabold text-[#1a1e63] leading-snug mt-1 md:mt-3 mb-5 md:mb-10">
              Protect Your Health <br />
              And Take Care To Of <br />
              Your Health
            </h1>

            <button
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md 
             shadow-[0_4px_10px_rgba(249,115,22,0.5)] 
             hover:shadow-[0_6px_14px_rgba(234,88,12,0.6)] 
             font-semibold transition-all duration-300 cursor-pointer"
            >
              Read More
            </button>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center relative mt-10 md:mt-0">
            <div className="relative z-10 float-animation">
              <Image
                src={Image1}
                alt="Doctor"
                className="object-cover"
                width={680}
                height={700}
              />
            </div>
            <div className=" md:flex hidden absolute bottom-0 right-0 float-animation z-0 float-animation-left-right">
              <Image
                src={Image4}
                alt="Doctor"
                className="object-cover"
                width={150}
                height={67}
              />
            </div>
            <div className=" md:flex hidden absolute top-0 left-0 float-animation z-0 float-animation">
              <Image
                src={Image5}
                alt="Doctor"
                className="object-cover"
                width={80}
                height={80}
              />
            </div>
          </div>
        </div>
        {/* <div className="wave"></div> */}
      </section>
      <section className=" relative overflow-hidden ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-6 py-20 gap-4">
          <div className="flex-1 flex justify-center flex-col  relative mt-10 md:mt-0 gap-4">
            <div className="flex gap-4 items-end mr-5">
              <div className="relative z-10">
                <Image
                  src={Image7}
                  alt="Doctor"
                  className="object-cover  rounded-tr-[80px] rounded-br-[60px] rounded-bl-[60px]"
                  width={241}
                  height={241}
                />
              </div>
              <div className="relative z-10">
                <Image
                  src={Image8}
                  alt="Doctor"
                  className="object-cover  rounded-tl-[60px] rounded-br-[60px] rounded-bl-[60px]"
                  width={299}
                  height={299}
                />
              </div>
            </div>
            <div className="flex gap-4  mr-5">
              <div className="relative z-10">
                <Image
                  src={Image9}
                  alt="Doctor"
                  className="object-cover rounded-tl-[60px] rounded-br-[60px] rounded-tr-[60px] w-[85px] h-[85px] md:w-[240px] md:h-[185px]"
                  width={185}
                  height={185}
                />
              </div>
              <div className="relative z-10  ">
                <div className="bg-[#e5e6fe] min-h-40 min-w-36 lg:min-h-56  lg:min-w-56 relative px-5 py-5  rounded-tl-[60px] rounded-bl-[60px] rounded-tr-[60px]">
                  <div className=" absolute  border-[1px] border-r-[#565acf] px-4  lg:px-8 py-3 min-h-[160px] min-w-[60px] lg:min-h-[220px] lg:min-w-[220px] rounded-tr-[60px] rounded-tl-[60px] rounded-bl-[60px]">
                    <p className=" text-2xl lg:text-[80px] 2xl:text-[100px] text-[#565acf] leading-4 lg:leading-28 font-bold lg:py-0 py-2 ">
                      20
                    </p>
                    <p className="font-bold text-base">Year Experience</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#f17732] xl:w-[50px] xl:h-[50px] top-[280px] left-[225px] rounded-xl absolute rotate-45"></div>
          </div>
          <div className="flex-1 space-y-5 z-10">
            <div className="bg-[repeating-linear-gradient(45deg,#fdece2,transparent_10px)] px-2 py-2 inline-block">
              <h1 className="text-sm md:text-[21px] font-bold text-[#f17732] px-2">
                About Us
              </h1>
            </div>

            <h1 className="text-4xl md:text-[36px] font-extrabold text-[#1a1e63] leading-snug mt-3 mb-5">
              The Great Place Of <br /> Medical Hospital Cente
            </h1>

            <p>
              We provide the special tips and advice’s of heath care treatment
              and high level of best technology involve in the our hospital.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-[1px] rounded-md border-[#b2f0fb] flex items-center  gap-4 ">
                <div className="bg-[#ecfcff] px-4 py-2 rounded-tr-[30px] rounded-br-[5px]">
                  <svg
                    enableBackground="new 0 0 512 512"
                    height="45"
                    viewBox="0 0 512 512"
                    width="45"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="m509.82 327.343-21.991-27.599c-1.896-2.381-4.775-3.768-7.82-3.768h-7.712l-74.353-93.385c-1.897-2.383-4.777-3.771-7.823-3.771h-22.862v-22.765c0-19.014-15.43-34.483-34.396-34.483h-97.678v-4.552c0-28.428-23.127-51.555-51.555-51.555s-51.555 23.127-51.555 51.555v4.552h-97.678c-18.966 0-34.397 15.47-34.397 34.484v251.241c0 5.523 4.478 10 10 10h22.279c4.628 22.794 24.758 39.999 48.815 39.999s44.186-17.205 48.814-39.999h250.37c4.628 22.794 24.757 39.999 48.814 39.999s44.187-17.205 48.815-39.999h24.093c5.522 0 10-4.477 10-10v-93.722c0-2.264-.769-4.461-2.18-6.232zm-124.52-108.523 61.432 77.156h-79.474v-77.156zm-233.226-81.799c0-17.399 14.155-31.555 31.555-31.555s31.555 14.156 31.555 31.555v4.552h-63.109v-4.552zm-132.074 39.035c0-7.986 6.459-14.483 14.397-14.483h298.464c7.938 0 14.396 6.497 14.396 14.483v241.241h-217.35c-4.628-22.794-24.757-39.999-48.814-39.999s-44.187 17.205-48.815 39.999h-12.278zm61.094 281.24c-16.44 0-29.816-13.458-29.816-29.999s13.376-29.999 29.816-29.999 29.815 13.458 29.815 29.999-13.375 29.999-29.815 29.999zm347.998 0c-16.44 0-29.815-13.458-29.815-29.999s13.375-29.999 29.815-29.999 29.816 13.458 29.816 29.999-13.376 29.999-29.816 29.999zm62.908-39.999h-14.093c-4.628-22.794-24.758-39.999-48.815-39.999s-44.186 17.205-48.814 39.999h-13.02v-101.321h107.932l16.81 21.096z"></path>
                    <path d="m183.629 66.808c5.522 0 10-4.477 10-10v-12.104c0-5.523-4.478-10-10-10s-10 4.477-10 10v12.104c0 5.523 4.477 10 10 10z"></path>
                    <path d="m236.764 94.969c1.934 1.829 4.404 2.736 6.871 2.736 2.652 0 5.299-1.048 7.266-3.127l10.626-11.229c3.796-4.011 3.621-10.341-.391-14.137s-10.341-3.621-14.137.391l-10.626 11.229c-3.796 4.012-3.621 10.341.391 14.137z"></path>
                    <path d="m116.358 94.579c1.967 2.078 4.613 3.126 7.266 3.126 2.467 0 4.938-.907 6.871-2.737 4.012-3.796 4.187-10.125.391-14.137l-10.627-11.229c-3.796-4.011-10.126-4.187-14.137-.39-4.012 3.796-4.187 10.125-.391 14.137z"></path>
                    <path
                      d="m90.896 216.592h184.372v113.287h-184.372z"
                      fill="#b2f0fb"
                    ></path>
                  </svg>
                </div>
                <p>Emergency Help</p>
              </div>
              <div className="border-[1px] rounded-md border-[#a4fcc4] flex items-center  gap-4">
                <div className="bg-[#eefff4] px-4 py-2 rounded-tr-[30px] rounded-br-[5px]">
                  <svg
                    enableBackground="new 0 0 512 512"
                    height="45"
                    viewBox="0 0 512 512"
                    width="45"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="m351.524 124.49h-37.907v-37.907h-44.657v37.907h-37.906v44.657h37.906v37.907h44.657v-37.907h37.907z"
                      fill="#a4fcc4"
                    ></path>
                    <path d="m291.289 279.415c73.114 0 132.597-59.482 132.597-132.597s-59.483-132.596-132.597-132.596-132.598 59.482-132.598 132.596 59.484 132.597 132.598 132.597zm0-245.193c62.086 0 112.597 50.511 112.597 112.597s-50.511 112.597-112.597 112.597c-62.087 0-112.598-50.511-112.598-112.597s50.511-112.597 112.598-112.597z"></path>
                    <path d="m502 267.736c-32.668 0-59.245 26.577-59.245 59.245v13.605h-240.266v-19.048c0-23.625-19.221-42.846-42.846-42.846h-90.398v-17.584c0-32.668-26.577-59.245-59.245-59.245-5.522 0-10 4.478-10 10v275.914c0 5.522 4.478 10 10 10h49.245c5.522 0 10-4.478 10-10v-39.327h373.51v39.327c0 5.522 4.478 10 10 10h49.245c5.522 0 10-4.478 10-10v-210.041c0-5.522-4.478-10-10-10zm-342.356 30.957c12.598 0 22.846 10.249 22.846 22.846v19.048h-113.245v-41.894zm-110.399 179.085h-29.245v-254.623c16.812 4.434 29.245 19.77 29.245 37.954zm20-49.327v-67.864h373.51v67.864zm422.755 49.327h-29.245v-150.797c0-18.185 12.434-33.521 29.245-37.954z"></path>
                  </svg>
                </div>
                <p>Qualified Doctors</p>
              </div>
              <div className="border-[1px] rounded-md border-[#ffbdbc] flex items-center  gap-4">
                <div className="bg-[#fff0f0] px-4 py-2 rounded-tr-[30px] rounded-br-[5px]">
                  <svg
                    enableBackground="new 0 0 512 512"
                    height="45"
                    viewBox="0 0 512 512"
                    width="45"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="m397.886 191.161c-3.545-4.235-9.852-4.797-14.087-1.252-4.235 3.544-4.797 9.851-1.253 14.086 26.684 31.893 41.165 72.339 40.775 113.888-.886 94.681-79.215 172.782-174.608 174.1-48.125.666-93.326-17.479-127.401-51.087-33.708-33.246-52.272-77.526-52.272-124.685 0-59.98 30.361-115.236 81.216-147.809 51.27-32.838 79.187-66.186 93.348-111.507l2.581-8.26 2.58 8.257c9.333 29.869 25.53 55.364 49.516 77.939 4.02 3.786 10.35 3.593 14.136-.428 3.785-4.021 3.594-10.351-.429-14.136-21.713-20.438-35.736-42.471-44.133-69.341l-12.125-38.802c-1.305-4.175-5.171-7.018-9.545-7.018s-8.24 2.843-9.545 7.018l-12.126 38.807c-12.639 40.45-38.072 70.545-85.045 100.63-56.624 36.268-90.429 97.819-90.429 164.65 0 52.553 20.679 101.891 58.228 138.924 37.248 36.736 86.47 56.867 138.888 56.865.941 0 1.891-.006 2.833-.02 51.527-.712 100.087-21.236 136.733-57.792 36.664-36.573 57.12-84.914 57.6-136.118.432-46.301-15.704-91.371-45.436-126.909z"></path>
                    <path d="m279.576 280.012v-29.712c0-5.523-4.478-10-10-10h-46.783c-5.522 0-10 4.477-10 10v29.712h-29.711c-5.522 0-10 4.477-10 10v46.783c0 5.523 4.478 10 10 10h29.711v29.711c0 5.523 4.478 10 10 10h46.783c5.522 0 10-4.477 10-10v-29.711h29.712c5.522 0 10-4.477 10-10v-46.783c0-5.523-4.478-10-10-10zm19.712 46.783h-29.712c-5.522 0-10 4.477-10 10v29.711h-26.783v-29.711c0-5.523-4.478-10-10-10h-29.711v-26.783h29.711c5.522 0 10-4.477 10-10v-29.712h26.783v29.712c0 5.523 4.478 10 10 10h29.712z"></path>
                    <path
                      d="m369.497 246.666c51.239-.708 92.983-42.352 93.459-93.223.313-33.486-16.989-62.983-43.266-79.911-21.598-13.914-37.772-29.46-45.4-53.873l-6.143-19.659-6.143 19.661c-7.603 24.331-23.627 39.927-45.19 53.738-26.16 16.756-43.48 45.945-43.48 79.151 0 52.43 43.18 94.848 96.163 94.116z"
                      fill="#ffbdbc"
                    ></path>
                  </svg>
                </div>
                <p>Best Professionals</p>
              </div>
              <div className="border-[1px] rounded-md border-[#e2c4ff] flex items-center  gap-4">
                <div className="bg-[#f8f0ff] px-4 py-2 rounded-tr-[30px] rounded-br-[5px]">
                  <svg
                    enableBackground="new 0 0 512 512"
                    height="45"
                    viewBox="0 0 512 512"
                    width="45"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="m181.049 229.112-76.87 76.971c-14.045 14.07-14.045 36.883 0 50.953l50.881 50.974c14.045 14.07 36.815 14.07 50.86 0l178.611-178.899h-203.482z"
                      fill="#e2c4ff"
                    ></path>
                    <path
                      d="m495.277 81.339c-10.57-10.578-24.625-16.403-39.574-16.403-3.325 0-6.605.288-9.813.853 3.065-17.397-2.103-35.975-15.505-49.387-10.57-10.577-24.624-16.402-39.574-16.402s-29.003 5.825-39.573 16.402c-21.816 21.83-21.816 57.352 0 79.182 2.71 2.712 5.648 5.111 8.772 7.18l-18.689 18.716-52.105-52.184c-3.902-3.907-10.233-3.912-14.142-.012-3.908 3.902-3.914 10.234-.011 14.143l18.64 18.67-196.602 196.922c-17.56 17.593-17.902 46.002-1.029 64.017l-16.422 16.452c-3.896 3.903-3.896 10.226 0 14.129l12.383 12.406-88.75 88.913c-3.901 3.909-3.896 10.24.013 14.142 1.953 1.948 4.509 2.922 7.065 2.922 2.562 0 5.125-.979 7.078-2.936l88.724-88.887 12.357 12.38c1.876 1.88 4.422 2.936 7.078 2.936s5.202-1.056 7.078-2.936l16.396-16.426c8.547 8.028 19.644 12.432 31.418 12.432 12.28 0 23.825-4.79 32.506-13.487l196.588-196.91 18.617 18.648c1.953 1.956 4.515 2.935 7.077 2.935 2.557 0 5.113-.975 7.065-2.923 3.908-3.902 3.914-10.234.011-14.143l-52.155-52.24 18.732-18.758c2.054 3.126 4.453 6.09 7.198 8.836 10.57 10.577 24.624 16.402 39.573 16.402s29.003-5.825 39.574-16.402c21.817-21.831 21.817-57.352.001-79.182zm-129.892-50.8c6.792-6.796 15.822-10.539 25.426-10.539s18.635 3.743 25.427 10.539c13.407 13.416 13.997 34.875 1.773 49.001-.638.583-1.266 1.183-1.881 1.799-.616.617-1.214 1.245-1.795 1.882-6.533 5.671-14.791 8.766-23.524 8.766-9.604 0-18.634-3.743-25.427-10.54-14.025-14.035-14.025-36.873.001-50.908zm-239.787 380.799-24.74-24.786 9.327-9.344 14.287 14.313 10.454 10.473zm73.244-10.392c-4.903 4.912-11.42 7.617-18.352 7.617s-13.449-2.705-18.353-7.617l-50.881-50.975c-10.134-10.152-10.134-26.672-.001-36.823l196.578-196.898 87.616 87.767zm177.227-244.657-20.619-20.654 24.634-24.669c3.498.676 7.086 1.021 10.727 1.021 3.325 0 6.606-.288 9.813-.853-1.189 6.75-1.139 13.678.151 20.413zm105.062-9.905c-6.792 6.796-15.823 10.539-25.427 10.539s-18.635-3.743-25.427-10.539c-13.407-13.416-13.998-34.875-1.773-49.001.638-.583 1.266-1.183 1.881-1.799.617-.617 1.215-1.246 1.797-1.884 6.532-5.67 14.789-8.764 23.521-8.764 9.604 0 18.635 3.743 25.427 10.54 14.026 14.035 14.026 36.873.001 50.908z"
                      fill="#020288"
                    ></path>
                  </svg>
                </div>
                <p>Medical Treatment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className=" text-center my-10 ">
          <div className="bg-[repeating-linear-gradient(45deg,#fdece2,transparent_10px)] px-2 py-2 inline-block">
            <h1 className="text-sm md:text-[21px] font-bold text-[#f17732] px-2">
              About Us
            </h1>
          </div>
          <div>
            <h1 className="text-4xl md:text-[36px] font-extrabold text-[#1a1e63] leading-snug my-5">
              How it works?
            </h1>
          </div>
        </div>
        <div className="bg-card">
          <div className="md:max-w-7xl mx-auto px-6 py-20">
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
              <div className="bg-white [box-shadow:0_10px_60px_0_rgba(31,34,120,0.1)] px-10 py-5 rounded-2xl">
                <h6
                  className="text-[80px] font-black text-transparent 
               [text-shadow:0_10px_0_#ffe3d3] 
               [-webkit-text-stroke:2px_#f17732]"
                >
                  01
                </h6>
                <p className="text-base font-bold text-[#f17732]">
                  Make Appointmnet
                </p>
                <p className="text-sm mt-2">
                  It is a long established fact that a reader will be distracted
                  by the readable content of.
                </p>
                <button className="mt-6">
                  <div className="bg-[#e1e2f6] flex items-center p-1 rounded-lg">
                    <p className=" text-[#6c70d6] text-sm px-4 py-2 rounded-lg  font-semibold">
                      View More
                    </p>
                    <div className="bg-white rounded-lg px-2 py-2">
                      <MdArrowForwardIos />
                    </div>
                  </div>
                </button>
              </div>
              <div className="bg-white [box-shadow:0_10px_60px_0_rgba(31,34,120,0.1)] px-10 py-5 rounded-2xl">
                <h6
                  className="text-[80px] font-black text-transparent 
               [text-shadow:0_10px_0_#ffe3d3] 
               [-webkit-text-stroke:2px_#f17732]"
                >
                  02
                </h6>
                <p className="text-base font-bold text-[#f17732]">
                  Take Treatment
                </p>
                <p className="text-sm mt-2">
                  It is a long established fact that a reader will be distracted
                  by the readable content of.
                </p>
                <button className="mt-6">
                  <div className="bg-[#e1e2f6] flex items-center p-1 rounded-lg">
                    <p className=" text-[#6c70d6] text-sm px-4 py-2 rounded-lg  font-semibold">
                      View More
                    </p>
                    <div className="bg-white rounded-lg px-2 py-2">
                      <MdArrowForwardIos />
                    </div>
                  </div>
                </button>
              </div>
              <div className="bg-white [box-shadow:0_10px_60px_0_rgba(31,34,120,0.1)] px-10 py-5 rounded-2xl">
                <h6
                  className="text-[80px] font-black text-transparent 
               [text-shadow:0_10px_0_#ffe3d3] 
               [-webkit-text-stroke:2px_#f17732]"
                >
                  03
                </h6>
                <p className="text-base font-bold text-[#f17732]">
                  Registration
                </p>
                <p className="text-sm mt-2">
                  {" "}
                  It is a long established fact that a reader will be distracted
                  by the readable content of.
                </p>
                <button className="mt-6">
                  <div className="bg-[#e1e2f6] flex items-center p-1 rounded-lg">
                    <p className=" text-[#6c70d6] text-sm px-4 py-2 rounded-lg  font-semibold">
                      View More
                    </p>
                    <div className="bg-white rounded-lg px-2 py-2">
                      <MdArrowForwardIos />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
