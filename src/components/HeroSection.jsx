import { useState } from 'react'

function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const galleryImages = [
    '/images/gallery-photo-1.png',
    '/images/gallery-photo-2.png',
  ]

  const stats = [
    { value: '5000+', label: 'довольных клиентов' },
    { value: '6-12', label: 'месяцев окупаемость' },
    { value: '35к+', label: 'подписчиков\nв Instagram' },
  ]

  const menuItems = ['О нас', 'Отели', 'Франшиза', 'Анкета', 'Контакты']

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: 'url(/images/hero-background.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Central Block Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-[50px] pt-[40px] pb-[33px]">
        {/* Main Content - White Rectangle Block */}
        <div className="relative w-[1180px] h-[787px]">
          {/* Group 55 - White Rectangles (Rectangle 49 and 48) */}
          <div className="absolute inset-0">
            <img 
              src="/images/group-55.svg" 
              alt="Decorative rectangles" 
              className="w-full h-full"
            />
          </div>
          
          {/* Content Container */}
          <div className="relative h-full">
            {/* Top Section - Navigation (inside white rectangle) */}
            <div className="absolute left-[25px] top-[25px] flex justify-between items-center w-[1130px]">
              <div className="flex items-center gap-[11px]">
                {/* Logo */}
                <div className="flex flex-col items-center gap-[1px] w-[110.7px]">
                  <img 
                    src="/images/logo.svg" 
                    alt="Bubble Hotel Logo" 
                    className="w-[110.7px] h-[30.15px]"
                  />
                </div>
                
                {/* Menu */}
                <nav className="flex items-center gap-5">
                  {menuItems.map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal hover:opacity-70 transition-opacity"
                    >
                      {item}
                    </a>
                  ))}
                </nav>
              </div>
              
              {/* CTA Button */}
              <div className="flex items-center gap-0">
                <button className="flex items-center gap-[10px] px-6 py-[18px] bg-[#73A6D2] rounded-full hover:opacity-90 transition-opacity">
                  <span className="text-base leading-[1.08] font-semibold text-[#171717] whitespace-nowrap">
                    Оставить заявку
                  </span>
                </button>
                <button className="w-[53px] h-[53px] bg-[#73A6D2] rounded-full flex items-center justify-center hover:opacity-90 transition-opacity ml-0">
                  <img 
                    src="/images/plane-button.svg" 
                    alt="Send" 
                    className="w-6 h-6"
                  />
                </button>
              </div>
            </div>

            {/* Main Content Section */}
            <div className="absolute left-[36px] top-[113px] flex flex-col gap-[35px] w-[533px]">
              {/* Title and CTA */}
              <div className="flex flex-col gap-6">
                <h1 className="text-[42px] leading-[1.04] font-medium text-[#171717]" style={{ fontFamily: "'TT Chocolates Trl', sans-serif" }}>
                  Открой свой Bubble Hotel – доход от $18,000 уже 
                  <br />
                  в первый год
                </h1>
                
                <div className="flex items-center gap-0">
                  <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal w-[343px]">
                    За 5 лет мы открыли три собственных комплекса, прошли
                    путь от идеи до прибыльного бизнеса и собрали опыт, которым готовы
                    делиться
                  </p>
                  
                  <button className="ml-6 px-[26px] py-4 bg-[#171717] rounded-full hover:opacity-90 transition-opacity whitespace-nowrap">
                    <span className="text-base leading-[1.08] font-semibold text-[#FDFDFD]">
                      Узнать больше
                    </span>
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-start gap-0 w-[517px]">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[44px] leading-[1.04] font-medium text-[#171717]" style={{ fontFamily: "'TT Chocolates Trl', sans-serif" }}>
                        {stat.value}
                      </span>
                      <p className="text-[17px] leading-[1.14] tracking-[0.001] text-[#171717] font-normal whitespace-pre-line">
                        {stat.label}
                      </p>
                    </div>
                    {index < stats.length - 1 && (
                      <div className="mx-4 mt-7 w-0 h-[30px] border-l border-[#C5C5C5]" />
                    )}
                  </div>
                ))}
              </div>

              {/* Gallery Section - Under Stats */}
              <div className="relative w-[517px] h-[243px] mt-0">
                <div className="relative w-full h-full">
                  {/* Main Gallery Image (Top - 100% opacity) */}
                  <div className="absolute left-0 top-0 w-[517px] h-[227px] rounded-[28px] overflow-hidden z-10">
                    <img
                      src={galleryImages[(currentImageIndex + 1) % galleryImages.length]}
                      alt="Gallery"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Overlay Image (Bottom - 40% opacity) */}
                  <div className="absolute left-[22px] top-0 w-[469px] h-[243px] rounded-[28px] overflow-hidden opacity-40 z-0">
                    <img
                      src={galleryImages[currentImageIndex]}
                      alt="Gallery overlay"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Switch - Image Navigation */}
                  <div className="absolute right-[26px] top-[64px] flex flex-col gap-[14px] z-20">
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
                      className="w-[42px] h-[42px] bg-[rgba(242,242,242,0.55)] rounded-full flex items-center justify-center hover:bg-[rgba(242,242,242,0.75)] transition-colors cursor-pointer"
                    >
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 3L7 10M7 3L3 7M7 3L11 7" stroke="#171717" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <button
                      onClick={nextImage}
                      className="w-[42px] h-[42px] bg-[rgba(242,242,242,0.55)] rounded-full flex items-center justify-center hover:bg-[rgba(242,242,242,0.75)] transition-colors cursor-pointer"
                    >
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 10L7 3M7 10L3 6M7 10L11 6" stroke="#171717" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>

                  {/* Gallery Label */}
                  <div className="absolute left-[22px] top-[14px] flex flex-col items-center gap-[7px] z-20">
                    <button className="px-5 py-[10px] bg-[#FDFDFD] rounded-full hover:opacity-90 transition-opacity">
                      <span className="text-[17px] leading-[1.16] tracking-[0.001] font-normal text-[#171717]">
                        Bubble отель
                      </span>
                    </button>
                    <div className="flex items-center gap-[6px]">
                      <img 
                        src="/images/stars.svg" 
                        alt="Rating stars" 
                        className="w-[114px] h-[18px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

