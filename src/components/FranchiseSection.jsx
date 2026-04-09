function FranchiseSection() {
  const franchiseItems = [
    {
      id: 1,
      title: 'Маркетинг и продвижение',
      items: [
        'Готовые креативы для рекламы в Instagram и TikTok;',
        'Консультации по запуску рекламы и продвижению в вашем регионе.',
      ],
      width: '364px',
    },
    {
      id: 2,
      title: 'Брендинг и упаковка',
      items: [
        'Право использовать узнаваемый бренд Bubble Hotel;',
        'Шаблоны логотипов, баннеров, визиток, сертификатов.',
      ],
      width: '347px',
    },
    {
      id: 3,
      title: 'Домик под ключ',
      items: [
        'Конструкция Bubble Hotel (импорт) или Geksa (наше производство);',
        'Доставка, установка и базовое обустройство.',
      ],
      width: '378px',
    },
    {
      id: 4,
      title: 'Поддержка на всех этапах',
      items: [
        'Личный куратор;',
        'Консультации по всем вопросам;',
        'Чат с другими франчайзи: обмен опытом, поддержка, идеи.',
      ],
      width: '460px',
      height: '228px',
    },
    {
      id: 5,
      title: 'Методика запуска',
      items: [
        'Готовый план действий: от выбора локации до первой брони;',
        'Инструкции по обслуживанию, безопасности и работе с гостями;',
        'Расчёты рентабельности, помощь в ценообразовании.',
      ],
      width: '480px',
      height: '228px',
    },
  ]

  const CheckmarkIcon = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.4669 3.72684C11.7558 3.91574 11.8369 4.30308 11.648 4.59198L7.39799 11.092C7.29783 11.2452 7.13556 11.3467 6.95402 11.3699C6.77247 11.3931 6.58989 11.3355 6.45446 11.2124L3.70446 8.71241C3.44905 8.48022 3.43023 8.08494 3.66242 7.82953C3.89461 7.57412 4.28989 7.55529 4.5453 7.78749L6.75292 9.79441L10.6018 3.90792C10.7907 3.61902 11.178 3.53795 11.4669 3.72684Z"
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  )

  return (
    <div className="relative w-full min-h-[624px] overflow-hidden">
      {/* Background Image - Group 53 */}
      <div 
        className="absolute left-[-381px] top-[-14px] w-[1920px] h-[593px] -z-10"
      >
        <img 
          src="/images/group-53.svg" 
          alt="Background decoration" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-[60px] pt-[20px] pb-[20px]">
        <div className="w-[1160px] mx-auto">
          {/* Title */}
          <h2 
            className="text-[40px] leading-[1.04] font-bold text-[#171717] text-center mb-[34px] w-[980px] mx-auto"
            style={{ fontFamily: "'TT Chocolates Trl', sans-serif" }}
          >
            Что мы включили во франшизу, чтобы чтобы вы открыли прибыльный Bubble Hotel
          </h2>

          {/* Items Container */}
          <div className="flex flex-col gap-6 w-full">
            {/* First Row - 3 Items */}
            <div className="flex justify-center gap-9 w-full">
              {franchiseItems.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col p-6 pb-[30px] rounded-[32px]"
                  style={{
                    width: item.width,
                    backgroundColor: 'rgba(254, 252, 246, 0.3)',
                    boxShadow: '0px 1px 4px 0px rgba(12, 12, 13, 0.05), 0px 1px 4px 0px rgba(12, 12, 13, 0.1)',
                    backdropFilter: 'blur(68px)',
                  }}
                >
                  <div className="flex flex-col gap-[14px]">
                    <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                      {item.title}
                    </h3>
                    <div className="flex flex-col gap-[10px]">
                    {item.items.map((text, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-[3px]">
                          <CheckmarkIcon />
                        </div>
                        <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal flex-1">
                          {text}
                        </p>
                      </div>
                    ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Second Row - 2 Items */}
            <div className="flex justify-center items-center gap-9 w-full">
              {franchiseItems.slice(3).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col p-6 pb-[30px] rounded-[32px]"
                  style={{
                    width: item.width,
                    height: item.height,
                    backgroundColor: 'rgba(254, 252, 246, 0.3)',
                    boxShadow: '0px 1px 4px 0px rgba(12, 12, 13, 0.05), 0px 1px 4px 0px rgba(12, 12, 13, 0.1)',
                    backdropFilter: 'blur(68px)',
                  }}
                >
                  <div className="flex flex-col gap-[14px]">
                    <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                      {item.title}
                    </h3>
                    <div className="flex flex-col gap-[10px]">
                    {item.items.map((text, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-[3px]">
                          <CheckmarkIcon />
                        </div>
                        <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal flex-1">
                          {text}
                        </p>
                      </div>
                    ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FranchiseSection

