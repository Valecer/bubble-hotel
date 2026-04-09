function WhySection() {
  const items = [
    {
      id: 1,
      icon: '/images/emoji-up-6ed358.png',
      title: 'Поддержка на каждом этапе',
      description: 'Поможем выбрать формат, локацию и расскажем, как продвигаться',
      position: 'top-right',
    },
    {
      id: 2,
      icon: '/images/emoji-five-2e6b5e.png',
      title: '5 лет практического опыта',
      description: 'Мы сами прошли путь от идеи до успешного бизнеса',
      position: 'top-left',
    },
    {
      id: 3,
      icon: '/images/emoji-businessmod-73d198.png',
      title: 'Готовая бизнес-модель',
      description: 'Всё уже протестировано – от сценариев взаимодействия с гостями до ценообразования и сезонных акций',
      position: 'bottom-left',
    },
    {
      id: 4,
      icon: '/images/emoji-home-6fca91.png',
      title: 'Понятная экономика и быстрая окупаемость',
      description: 'Средний доход от одного домика – до $1,500 в месяц. Окупаемость – от 6 до 12 месяцев',
      position: 'bottom-right',
    },
  ]

  return (
    <div className="relative w-full min-h-[520px] overflow-hidden" style={{ backgroundColor: '#FEFCF6' }}>
      {/* Background Vector */}
      <div className="absolute left-[-67px] top-[-65.63px] w-[1280px] h-[537.64px] -z-0">
        <img 
          src="/images/vector-138.svg" 
          alt="Background decoration" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-[67px] pt-[45px] pb-[45px]">
        <div className="relative w-[1146px] h-[430px] mx-auto">
          {/* Title */}
          <h2 
            className="absolute left-[130px] top-[11px] w-[886px] text-[40px] leading-[1.04] font-bold text-[#171717] text-center"
            style={{ fontFamily: "'TT Chocolates Trl', sans-serif" }}
          >
            Почему партнеры выбирают именно нас?
          </h2>

          {/* Items Container */}
          <div className="absolute left-[17px] top-[139px] w-[714px] h-[243px]">
            {/* Top Left Item - 5 лет практического опыта */}
            <div className="absolute left-0 top-0 flex items-start gap-[9px] w-[327px]">
              <img 
                src={items[1].icon}
                alt={items[1].title}
                className="w-[50px] h-[42px] flex-shrink-0"
              />
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                  {items[1].title}
                </h3>
                <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal">
                  {items[1].description}
                </p>
              </div>
            </div>

            {/* Top Right Item - Поддержка на каждом этапе */}
            <div className="absolute left-[366px] top-0 flex items-start gap-[10px] w-[348px]">
              <img 
                src={items[0].icon}
                alt={items[0].title}
                className="w-[44px] h-[47px] flex-shrink-0"
              />
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                  {items[0].title}
                </h3>
                <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal">
                  {items[0].description}
                </p>
              </div>
            </div>

            {/* Bottom Left Item - Готовая бизнес-модель */}
            <div className="absolute left-0 top-[135px] flex items-start gap-[13px] w-[327px]">
              <div className="relative w-[38px] h-[48px] flex-shrink-0">
                <img 
                  src={items[2].icon}
                  alt={items[2].title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                  {items[2].title}
                </h3>
                <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal">
                  {items[2].description}
                </p>
              </div>
            </div>

            {/* Bottom Right Item - Понятная экономика */}
            <div className="absolute left-[366px] top-[135px] flex items-start gap-[10px] w-[348px]">
              <img 
                src={items[3].icon}
                alt={items[3].title}
                className="w-[49px] h-[37px] flex-shrink-0"
              />
              <div className="flex flex-col gap-2 flex-1 w-[287px]">
                <h3 className="text-[18px] leading-[1.12] font-semibold tracking-[0.0021] text-[#171717]">
                  {items[3].title}
                </h3>
                <p className="text-[17px] leading-[1.16] tracking-[0.001] text-[#171717] font-normal">
                  {items[3].description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side Image - Emoji Hand */}
          <div className="absolute right-[0px] top-[0px] w-[566px] h-[430px]">
            <img 
              src="/images/emoji-hand-e90644.png"
              alt="Decorative hand emoji"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhySection

