function AboutSection() {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-[50px] pt-[90px] pb-[64px]">
      {/* Title */}
      <h2 
        className="text-[40px] leading-[1.04] font-bold text-[#171717] text-center mb-[76px] w-[1180px] mx-auto"
        style={{ fontFamily: "'TT Chocolates Trl', sans-serif" }}
      >
        О проекте Bubble Hotel
      </h2>

      {/* Main Content Container - Group 56 */}
      <div className="w-[1180px] mx-auto">
        {/* Frame with Photo and Items */}
        <div className="flex items-center gap-[40px]">
          {/* Photo */}
          <div className="w-[529px] h-[365px] rounded-[32px] overflow-hidden flex-shrink-0">
            <img
              src="/images/about-photo-1d4816.png"
              alt="About Bubble Hotel"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Items */}
          <div className="flex flex-col gap-[34px] w-[611px]">
            {/* Top Row - Two Items */}
            <div className="flex gap-[30px]">
              {/* Item 1: Уникальность концепции */}
              <div className="flex flex-col gap-3 w-[281px]">
                <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                  Уникальность концепции
                </h3>
                <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal">
                  Отели Bubble и Geksa предлагают уникальный опыт для гостей, создавая незабываемую атмосферу для отдыха.
                </p>
              </div>

              {/* Item 2: Простота и комфорт */}
              <div className="flex flex-col gap-3 w-[300px]">
                <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                  Простота и комфорт
                </h3>
                <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal">
                  Каждый из этих отелей разработан с учётом потребностей гостей, предлагая комфорт и удобства на высшем уровне.
                </p>
              </div>
            </div>

            {/* Result Section */}
            <div className="flex flex-col gap-4 w-[592px]">
              <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#73A6D2]">
                Результат:
              </h3>

              <div className="flex flex-col gap-[13px] w-full">
                {/* Business Model Item */}
                <div className="flex items-start gap-3">
                  <div className="relative w-[39px] h-[33px] flex-shrink-0">
                    <img
                      src="/images/business-model-icon-b9dff9.png"
                      alt="Business Model"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute left-[14.9px] top-[1.98px] w-[18.03px] h-[6.98px] bg-[#F6E6D2] rounded-sm"></div>
                    <span 
                      className="absolute left-[16.83px] top-[2.75px] text-[2.59px] leading-[1.11] font-bold tracking-[0.015] uppercase text-[#171717]"
                      style={{ fontFamily: "'Raleway', sans-serif" }}
                    >
                      Бизнес модель
                    </span>
                  </div>
                  <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal flex-1">
                    Готовая бизнес-модель, которая обеспечит быструю окупаемость и стабильный доход.
                  </p>
                </div>

                {/* Support Item */}
                <div className="flex items-start gap-[15px] pl-[3px]">
                  <div className="w-[33px] h-[33px] flex-shrink-0">
                    <img
                      src="/images/support-icon-433e01.png"
                      alt="Support"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal flex-1">
                    Поддержка на всех этапах — от выбора местоположения до ежедневного управления.
                  </p>
                </div>

                {/* Brand Item */}
                <div className="flex items-start gap-[17px] pl-[5px]">
                  <div className="w-[29px] h-[38px] flex-shrink-0">
                    <img
                      src="/images/brand-icon-48fb7e.png"
                      alt="Brand"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal flex-1">
                    Использование узнаваемого бренда и его репутации для привлечения клиентов и создания доверия на рынке.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutSection

