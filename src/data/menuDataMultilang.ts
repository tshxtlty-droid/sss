import { Language } from '../types';

export interface MenuItemMultilang {
  name: Record<Language, string>;
  price: number;
  image: string;
  description: Record<Language, string>;
  detailedDescription: Record<Language, string>;
}

export interface MenuCategoryMultilang {
  category: Record<Language, string>;
  items: MenuItemMultilang[];
}

export const menuDataMultilang: MenuCategoryMultilang[] = [
  {
    category: {
      tr: "Kampanya",
      en: "Campaign",
      ru: "Акция"
    },
    items: [
      {
        name: {
          tr: "Tatlı Alana Kahve Bedava",
          en: "Free Coffee with Dessert",
          ru: "Бесплатный кофе с десертом"
        },
        price: 0,
        image: "https://images.pexels.com/photos/14630365/pexels-photo-14630365.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "",
          en: "",
          ru: ""
        },
        detailedDescription: {
          tr: "Herhangi bir tatlı siparişinizle kahveniz bizden!",
          en: "Your coffee is on us with any dessert order!",
          ru: "Ваш кофе за наш счет при заказе любого десерта!"
        }
      }
    ]
  },
  {
    category: {
      tr: "Frozen",
      en: "Frozen",
      ru: "Фрозен"
    },
    items: [
      {
        name: {
          tr: "Karpuz Çilek Frozen",
          en: "Watermelon Strawberry Frozen",
          ru: "Арбузно-клубничный фрозен"
        },
        price: 170,
        image: "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Karpuz ve çilek püresi ile hazırlanan serinletici frozen.",
          en: "Refreshing frozen made with watermelon and strawberry puree.",
          ru: "Освежающий фрозен из арбузного и клубничного пюре."
        },
        detailedDescription: {
          tr: "Taptaze karpuz ve çilek püresinin doğal canlılığıyla hazırlanan bu frozen, sıcak günlerde ferah bir mola sunmak için sevgi ve profesyonellikle hazırlanır.",
          en: "This frozen is prepared with the natural vibrancy of fresh watermelon and strawberry puree, crafted with love and professionalism to offer a refreshing break on hot days.",
          ru: "Этот фрозен приготовлен из свежего арбузного и клубничного пюре с естественной яркостью, с любовью и профессионализмом, чтобы предложить освежающий перерыв в жаркие дни."
        }
      },
      {
        name: {
          tr: "Çilek Frozen",
          en: "Strawberry Frozen",
          ru: "Клубничный фрозен"
        },
        price: 170,
        image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Taze çilek püresi ve buz ile yapılmış ferah içecek.",
          en: "Refreshing drink made with fresh strawberry puree and ice.",
          ru: "Освежающий напиток из свежего клубничного пюре и льда."
        },
        detailedDescription: {
          tr: "Özenle seçilen çileklerin pürüzsüz püresiyle hazırlanan bu frozen, tatlı ve ferah lezzet arayanlar için hassasiyet ve sevgiyle hazırlanmış bir yaz klasiğidir.",
          en: "Prepared with the smooth puree of carefully selected strawberries, this frozen is a summer classic crafted with care and love for those seeking sweet and refreshing flavors.",
          ru: "Приготовленный из гладкого пюре тщательно отобранной клубники, этот фрозен - летняя классика, созданная с заботой и любовью для тех, кто ищет сладкие и освежающие вкусы."
        }
      },
      {
        name: {
          tr: "Çarkıfelek Frozen",
          en: "Passion Fruit Frozen",
          ru: "Фрозен из маракуйи"
        },
        price: 170,
        image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Passion fruit aromalı tropik frozen.",
          en: "Tropical frozen with passion fruit flavor.",
          ru: "Тропический фрозен со вкусом маракуйи."
        },
        detailedDescription: {
          tr: "Çarkıfelek meyvesinin egzotik aromasını buzlu kıvamla buluşturan bu tat, ferahlığı profesyonellik ve sevgiyle harmanlayan özel bir içecektir.",
          en: "This taste combines the exotic aroma of passion fruit with an icy texture, a special drink that blends refreshment with professionalism and love.",
          ru: "Этот вкус сочетает экзотический аромат маракуйи с ледяной текстурой, особый напиток, который сочетает свежесть с профессионализмом и любовью."
        }
      },
      {
        name: {
          tr: "Orman Meyveli Frozen",
          en: "Forest Fruit Frozen",
          ru: "Фрозен из лесных ягод"
        },
        price: 170,
        image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Böğürtlen, yaban mersini ve frambuaz karışımlı frozen.",
          en: "Frozen mixed with blackberry, blueberry and raspberry.",
          ru: "Фрозен из ежевики, черники и малины."
        },
        detailedDescription: {
          tr: "Böğürtlen, frambuaz ve yaban mersinin derin aromalarını taşıyan bu frozen, doğal meyve lezzetlerini sevgiyle bir araya getirir ve özel bir ferahlık sunar.",
          en: "Carrying the deep aromas of blackberry, raspberry and blueberry, this frozen lovingly brings together natural fruit flavors and offers a special refreshment.",
          ru: "Несущий глубокие ароматы ежевики, малины и черники, этот фрозен с любовью объединяет натуральные фруктовые вкусы и предлагает особую свежесть."
        }
      },
      {
        name: {
          tr: "Mango Frozen",
          en: "Mango Frozen",
          ru: "Манго фрозен"
        },
        price: 170,
        image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Mango püresiyle hazırlanan tropik frozen.",
          en: "Tropical frozen prepared with mango puree.",
          ru: "Тропический фрозен из мангового пюре."
        },
        detailedDescription: {
          tr: "Olgun mango püresinin tropik tatlılığıyla hazırlanan bu frozen, hem nefis aroması hem de özenli yapımıyla keyifli bir yaz serinliği sunar.",
          en: "Prepared with the tropical sweetness of ripe mango puree, this frozen offers a delightful summer coolness with both its exquisite aroma and careful preparation.",
          ru: "Приготовленный с тропической сладостью спелого мангового пюре, этот фрозен предлагает восхитительную летнюю прохладу как своим изысканным ароматом, так и тщательным приготовлением."
        }
      }
    ]
  },
  {
    category: {
      tr: "Soğuk İçecekler",
      en: "Cold Drinks",
      ru: "Холодные напитки"
    },
    items: [
      {
        name: {
          tr: "Limonata",
          en: "Lemonade",
          ru: "Лимонад"
        },
        price: 120,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Taze limon suyu ile hazırlanan klasik limonata.",
          en: "Classic lemonade made with fresh lemon juice.",
          ru: "Классический лимонад из свежего лимонного сока."
        },
        detailedDescription: {
          tr: "Taze sıkılmış limonlarla hazırlanan klasik limonatamız, doğal ferahlığı sevgimiz ve profesyonelliğimizle buluşturan eşsiz bir lezzettir.",
          en: "Our classic lemonade made with freshly squeezed lemons is a unique flavor that combines natural freshness with our love and professionalism.",
          ru: "Наш классический лимонад из свежевыжатых лимонов - это уникальный вкус, сочетающий натуральную свежесть с нашей любовью и профессионализмом."
        }
      },
      {
        name: {
          tr: "Karpuz Çilek Limonata",
          en: "Watermelon Strawberry Lemonade",
          ru: "Арбузно-клубничный лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg",
        description: {
          tr: "Limonata, karpuz ve çilek karışımı.",
          en: "Lemonade, watermelon and strawberry mix.",
          ru: "Смесь лимонада, арбуза и клубники."
        },
        detailedDescription: {
          tr: "Karpuz ve çileğin doğal tatlılığı, limonatanın canlı asiditesiyle sevgiyle harmanlanarak özenle hazırlanmış benzersiz bir yaz içeceği sunar.",
          en: "The natural sweetness of watermelon and strawberry is lovingly blended with the vibrant acidity of lemonade to offer a carefully prepared unique summer drink.",
          ru: "Натуральная сладость арбуза и клубники с любовью смешивается с яркой кислотностью лимонада, предлагая тщательно приготовленный уникальный летний напиток."
        }
      },
      {
        name: {
          tr: "Çilek Limonata",
          en: "Strawberry Lemonade",
          ru: "Клубничный лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg",
        description: {
          tr: "Taze çilek püresi ile zenginleştirilmiş limonata.",
          en: "Lemonade enriched with fresh strawberry puree.",
          ru: "Лимонад, обогащенный свежим клубничным пюре."
        },
        detailedDescription: {
          tr: "Doğal çilek tadının limonata ile birleştiği bu içecek, ferahlığı ve tatlılığı mükemmel dengede sunmak için özenle hazırlanır.",
          en: "This drink where natural strawberry flavor meets lemonade is carefully prepared to offer refreshment and sweetness in perfect balance.",
          ru: "Этот напиток, где натуральный клубничный вкус встречается с лимонадом, тщательно приготовлен, чтобы предложить свежесть и сладость в идеальном балансе."
        }
      },
      {
        name: {
          tr: "Naneli Limonata",
          en: "Mint Lemonade",
          ru: "Мятный лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Nane yaprakları ile hazırlanmış ferah limonata.",
          en: "Refreshing lemonade prepared with mint leaves.",
          ru: "Освежающий лимонад с листьями мяты."
        },
        detailedDescription: {
          tr: "Taze nane yapraklarının canlı aromasıyla hazırlanmış bu limonata, her anınıza ferahlık katmak için sevgiyle üretilir.",
          en: "This lemonade prepared with the vibrant aroma of fresh mint leaves is produced with love to add freshness to every moment.",
          ru: "Этот лимонад, приготовленный с ярким ароматом свежих листьев мяты, производится с любовью, чтобы добавить свежесть каждому моменту."
        }
      },
      {
        name: {
          tr: "Mango Limonata",
          en: "Mango Lemonade",
          ru: "Манго лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg",
        description: {
          tr: "Mango aromalı limonata.",
          en: "Mango flavored lemonade.",
          ru: "Лимонад со вкусом манго."
        },
        detailedDescription: {
          tr: "Tropik mango aroması ile limonatanın ferahlığını birleştiren bu içecek, profesyonel bir denge ile hazırlanmış özel bir karışımdır.",
          en: "This drink combining tropical mango aroma with the freshness of lemonade is a special blend prepared with professional balance.",
          ru: "Этот напиток, сочетающий тропический аромат манго со свежестью лимонада, представляет собой особую смесь, приготовленную с профессиональным балансом."
        }
      },
      {
        name: {
          tr: "Ice Tea",
          en: "Ice Tea",
          ru: "Холодный чай"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Siyah çay bazlı soğuk çay.",
          en: "Black tea based cold tea.",
          ru: "Холодный чай на основе черного чая."
        },
        detailedDescription: {
          tr: "Demlenmiş çayın taze tadını koruyarak hazırlanan bu Ice Tea, hafif aromasıyla sevgi ve ustalıkla sunulan bir ferahlık kaynağıdır.",
          en: "This Ice Tea prepared while preserving the fresh taste of brewed tea is a source of refreshment served with love and mastery with its light aroma.",
          ru: "Этот холодный чай, приготовленный с сохранением свежего вкуса заваренного чая, является источником свежести, подаваемым с любовью и мастерством с его легким ароматом."
        }
      },
      {
        name: {
          tr: "Pepsi",
          en: "Pepsi",
          ru: "Пепси"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Gazlı içecek.",
          en: "Carbonated drink.",
          ru: "Газированный напиток."
        },
        detailedDescription: {
          tr: "Klasik ve enerjik tadıyla serinletici bir içecek deneyimi.",
          en: "A refreshing drink experience with its classic and energetic taste.",
          ru: "Освежающий напиток с классическим и энергичным вкусом."
        }
      },
      {
        name: {
          tr: "Meyve Suyu",
          en: "Fruit Juice",
          ru: "Фруктовый сок"
        },
        price: 100,
        image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg",
        description: {
          tr: "Karışık meyve aromalı içecek.",
          en: "Mixed fruit flavored drink.",
          ru: "Напиток со смешанным фруктовым вкусом."
        },
        detailedDescription: {
          tr: "Doğal meyve aromalarını taşıyan hafif ve ferahlatıcı içim.",
          en: "Light and refreshing drink carrying natural fruit aromas.",
          ru: "Легкий и освежающий напиток с натуральными фруктовыми ароматами."
        }
      },
      {
        name: {
          tr: "Yedigün",
          en: "Yedigun",
          ru: "Едигюн"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Portakal aromalı gazlı içecek.",
          en: "Orange flavored carbonated drink.",
          ru: "Газированный напиток со вкусом апельсина."
        },
        detailedDescription: {
          tr: "Portakal tadının enerjik ve canlı bir yorumunu sunar.",
          en: "Offers an energetic and vibrant interpretation of orange flavor.",
          ru: "Предлагает энергичную и яркую интерпретацию апельсинового вкуса."
        }
      },
      {
        name: {
          tr: "Sade Soda",
          en: "Plain Soda",
          ru: "Простая содовая"
        },
        price: 65,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Doğal maden sodası.",
          en: "Natural mineral soda.",
          ru: "Натуральная минеральная содовая."
        },
        detailedDescription: {
          tr: "Doğal mineralli yapısıyla hafif ve ferah bir içim sunar.",
          en: "Offers a light and refreshing drink with its natural mineral structure.",
          ru: "Предлагает легкий и освежающий напиток с натуральной минеральной структурой."
        }
      },
      {
        name: {
          tr: "Meyveli Soda",
          en: "Fruit Soda",
          ru: "Фруктовая содовая"
        },
        price: 75,
        image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg",
        description: {
          tr: "Meyve aromalı gazlı içecek.",
          en: "Fruit flavored carbonated drink.",
          ru: "Газированный напиток с фруктовым вкусом."
        },
        detailedDescription: {
          tr: "Hafif tatlı meyve aromalarıyla canlandırıcı bir soda deneyimi.",
          en: "A revitalizing soda experience with lightly sweet fruit aromas.",
          ru: "Оживляющий опыт содовой с легкими сладкими фруктовыми ароматами."
        }
      },
      {
        name: {
          tr: "Churchill",
          en: "Churchill",
          ru: "Черчилль"
        },
        price: 90,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Soda, limon ve tuz karışımı.",
          en: "Soda, lemon and salt mix.",
          ru: "Смесь содовой, лимона и соли."
        },
        detailedDescription: {
          tr: "Soda, limon ve tuzun dengeli bir birleşimiyle hazırlanan ferahlatıcı karışım.",
          en: "Refreshing mix prepared with a balanced combination of soda, lemon and salt.",
          ru: "Освежающая смесь, приготовленная со сбалансированной комбинацией содовой, лимона и соли."
        }
      },
      {
        name: {
          tr: "Redbull",
          en: "Redbull",
          ru: "Редбулл"
        },
        price: 120,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Enerji içeceği.",
          en: "Energy drink.",
          ru: "Энергетический напиток."
        },
        detailedDescription: {
          tr: "Enerjiye ihtiyaç duyanlar için güçlü ve dinamik bir içim.",
          en: "A powerful and dynamic drink for those who need energy.",
          ru: "Мощный и динамичный напиток для тех, кому нужна энергия."
        }
      },
      {
        name: {
          tr: "Ayran",
          en: "Ayran",
          ru: "Айран"
        },
        price: 55,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Yoğurt, su ve tuz.",
          en: "Yogurt, water and salt.",
          ru: "Йогурт, вода и соль."
        },
        detailedDescription: {
          tr: "Doğal yoğurt ile hazırlanan ayran, tazelik ve hafiflik arayanlara geleneksel bir dokunuş sunar.",
          en: "Ayran prepared with natural yogurt offers a traditional touch to those seeking freshness and lightness.",
          ru: "Айран, приготовленный из натурального йогурта, предлагает традиционное прикосновение тем, кто ищет свежесть и легкость."
        }
      },
      {
        name: {
          tr: "Su",
          en: "Water",
          ru: "Вода"
        },
        price: 35,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Doğal içme suyu.",
          en: "Natural drinking water.",
          ru: "Натуральная питьевая вода."
        },
        detailedDescription: {
          tr: "Saf ve doğal içme suyu.",
          en: "Pure and natural drinking water.",
          ru: "Чистая и натуральная питьевая вода."
        }
      }
    ]
  }
];
