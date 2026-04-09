import { motion } from "framer-motion";
import { Star, Quote, ShoppingBag, Zap, TrendingUp } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

const defaultReviews = [
  {
    id: 1,
    name: "Алексей Петров",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    product: "Беспроводные наушники Pro",
    rating: 5,
    text: "Отличное качество звука! Шумоподавление работает превосходно, а батарея держится несколько дней. Лучшая покупка в этом году.",
    date: "2 дня назад",
    verified: true,
  },
  {
    id: 2,
    name: "Мария Иванова",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    product: "4K Smart TV 65\"",
    rating: 5,
    text: "Качество изображения потрясающее! Настройка была очень простой, а умные функции работают безупречно. Рекомендую любителям кино.",
    date: "5 дней назад",
    verified: true,
  },
  {
    id: 3,
    name: "Дмитрий Соколов",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    product: "Игровой ноутбук X1",
    rating: 5,
    text: "Этот ноутбук справляется со всеми задачами. Игровая производительность исключительная, и он остается прохладным даже во время интенсивных сессий.",
    date: "1 неделю назад",
    verified: true,
  },
  {
    id: 4,
    name: "Елена Козлова",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
    product: "Смартфон Pro Max",
    rating: 5,
    text: "Качество камеры невероятное! Батарея превосходит ожидания, а дисплей просто великолепен. Стоит каждой копейки.",
    date: "1 неделю назад",
    verified: true,
  },
  {
    id: 5,
    name: "Игорь Волков",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    product: "Bluetooth колонка Max",
    rating: 4,
    text: "Отличный звук для своего размера! Портативная и прочная. Идеально для активного отдыха. Единственное пожелание - немного громче на максимальной громкости.",
    date: "2 недели назад",
    verified: true,
  },
  {
    id: 6,
    name: "Анна Морозова",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    product: "Умные часы Elite",
    rating: 5,
    text: "Отслеживает все идеально! Батарея держится 3 дня, а функции здоровья очень точные. Обожаю элегантный дизайн.",
    date: "2 недели назад",
    verified: true,
  },
  {
    id: 7,
    name: "Сергей Новиков",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=face",
    product: "Планшет Pro 12\"",
    rating: 5,
    text: "Идеально для работы и развлечений. Дисплей кристально четкий, а производительность молниеносная. Очень доволен!",
    date: "3 недели назад",
    verified: true,
  },
  {
    id: 8,
    name: "Ольга Лебедева",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    product: "Механическая клавиатура RGB",
    rating: 5,
    text: "Лучший опыт печати! Переключатели ощущаются великолепно, а RGB подсветка настраивается. Обязательно для любой настройки.",
    date: "3 недели назад",
    verified: true,
  },
  {
    id: 9,
    name: "Владимир Семенов",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    product: "Беспроводная мышь Pro",
    rating: 4,
    text: "Удобная и точная. Батарея отличная, работает на любой поверхности. Отличное соотношение цена-качество.",
    date: "1 месяц назад",
    verified: true,
  },
];

export default function ReviewsSection({ reviews = defaultReviews, className }) {
  const [hoveredCard, setHoveredCard] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.23, 0.86, 0.39, 0.96],
      },
    },
  };

  const statsVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className={cn("relative w-full bg-gradient-to-br from-background via-background to-muted/20 py-20 px-4 overflow-hidden", className)}>
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Star className="h-4 w-4 text-primary fill-primary" />
            </motion.div>
            <span className="text-sm font-medium text-primary">
              Отзывы клиентов
            </span>
            <Badge variant="secondary" className="text-xs">
              4.9/5
            </Badge>
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Что говорят наши клиенты
          </motion.h2>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Присоединяйтесь к тысячам довольных клиентов, которые доверяют нам свои потребности в электронике
          </motion.p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            { icon: ShoppingBag, value: "50K+", label: "Продано товаров" },
            { icon: Star, value: "4.9/5", label: "Средний рейтинг" },
            { icon: Zap, value: "24/7", label: "Поддержка" },
            { icon: TrendingUp, value: "98%", label: "Удовлетворенность" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={statsVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <motion.div
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <div className="text-3xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              variants={cardVariants}
              onHoverStart={() => setHoveredCard(review.id)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <Card className="h-full border-border/50 bg-card/80 backdrop-blur-sm hover:border-primary/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-6 relative">
                  {/* Quote Icon */}
                  <motion.div
                    className="absolute top-4 right-4 opacity-10"
                    animate={{
                      rotate: hoveredCard === review.id ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Quote className="h-12 w-12 text-primary" />
                  </motion.div>

                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {review.verified && (
                        <motion.div
                          className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                        >
                          <Star className="h-3 w-3 text-primary-foreground fill-primary-foreground" />
                        </motion.div>
                      )}
                    </motion.div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">
                        {review.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2">
                        {review.product}
                      </p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              delay: 0.5 + index * 0.1 + i * 0.05,
                              duration: 0.3,
                            }}
                          >
                            <Star
                              className={cn(
                                "h-4 w-4",
                                i < review.rating
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-muted-foreground/30"
                              )}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Text */}
                  <motion.p
                    className="text-sm text-muted-foreground leading-relaxed mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    "{review.text}"
                  </motion.p>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{review.date}</span>
                    {review.verified && (
                      <Badge variant="secondary" className="text-xs">
                        Проверенная покупка
                      </Badge>
                    )}
                  </div>

                  {/* Hover Effect Border */}
                  <motion.div
                    className={cn(
                      "absolute inset-0 border-2 rounded-lg pointer-events-none transition-colors duration-300",
                      hoveredCard === review.id ? "border-primary/30" : "border-primary/0"
                    )}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-muted-foreground mb-4">
            Присоединяйтесь к нашему сообществу довольных клиентов
          </p>
          <motion.div
            className="inline-flex items-center gap-2 text-primary font-medium"
            whileHover={{ x: 5 }}
          >
            <span>Купить сейчас</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

