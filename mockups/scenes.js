// Mockup data for screenshots. Contacts and conversations are fictional.
// Each translatable string is { en, tr }; viewer language = ?lang.
window.CT_MOCK_UI = {
  en: {
    native: 'EN',
    nativeName: 'English',
    typeMessage: 'Type a message',
    search: 'Search',
    online: 'online',
    voiceLabel: 'Voice message',
    undo: 'Restore original',
    backReads: 'Your contact will read this — English back-translation:',
    btnAuto: 'Will be translated to {lang} automatically when sending (click to preview)',
    feed: "What's on your mind?",
    messages: 'Messages',
    forYou: 'For you',
    home: 'Home',
    chats: 'Chats',
    dms: 'Direct Messages',
    following: 'Following',
    contacts: 'Contacts'
  },
  tr: {
    native: 'TR',
    nativeName: 'Türkçe',
    typeMessage: 'Bir mesaj yazın',
    search: 'Ara',
    online: 'çevrimiçi',
    voiceLabel: 'Sesli mesaj',
    undo: 'Orijinale dön',
    backReads: 'Karşı taraf bunu okuyacak — Türkçe geri çevirisi:',
    btnAuto: 'Gönderirken otomatik olarak {lang} diline çevrilecek (önizlemek için tıklayın)',
    feed: 'Ne düşünüyorsun?',
    messages: 'Mesajlar',
    forYou: 'Sana özel',
    home: 'Ana sayfa',
    chats: 'Sohbetler',
    dms: 'Direkt Mesajlar',
    following: 'Takip edilenler',
    contacts: 'Kişiler'
  }
};

window.CT_SCENES = {
  whatsapp: {
    platform: 'whatsapp',
    url: 'web.whatsapp.com',
    caption: {
      en: ['Read and reply in any language', 'A language for every chat — translations appear under each message.'],
      tr: ['Her dilde oku ve yanıtla', 'Her sohbete ayrı dil — çeviriler her mesajın altında.']
    },
    contact: { name: 'Lucía Fernández', initials: 'LF', color: '#f59e0b' },
    lang: ['es', 'Español'],
    chats: [
      ['Lucía Fernández', '#f59e0b', '¿El modelo marrón…', '14:32'],
      ['Ahmet Yılmaz', '#10b981', '👍', '13:05'],
      ['Studio Team', '#6366f1', 'Mia: Photos uploaded', '11:48'],
      ['Mateo Ruiz', '#ef4444', '🎤 0:21', '10:17'],
      ['Anna Schmidt', '#8b5cf6', 'Danke schön!', 'Mon'],
      ['Kenji Sato', '#0ea5e9', 'ありがとう', 'Sun']
    ],
    messages: [
      { in: true, time: '14:28', text: '¡Hola! Vi tus bolsos de cuero en Instagram. ¿Hacen envíos a Madrid?', t: { en: 'Hi! I saw your leather bags on Instagram. Do you ship to Madrid?', tr: "Merhaba! Deri çantalarınızı Instagram'da gördüm. Madrid'e gönderim yapıyor musunuz?" } },
      { in: false, time: '14:30', text: '¡Claro! El envío a España tarda 3–5 días y es gratis a partir de 80 €.', t: { en: 'Of course! Shipping to Spain takes 3–5 days and is free over €80.', tr: "Tabii! İspanya'ya gönderim 3–5 gün sürüyor ve 80 € üzeri ücretsiz." } },
      { in: true, time: '14:32', text: 'Perfecto. ¿El modelo marrón todavía está disponible en tamaño grande?', t: { en: 'Perfect. Is the brown model still available in the large size?', tr: 'Harika. Kahverengi model büyük boyda hâlâ mevcut mu?' } }
    ],
    composer: { en: 'Yes, we have 2 left. Shall I reserve one for you?', tr: 'Evet, 2 tane kaldı. Size bir tane ayırayım mı?' }
  },

  telegram: {
    platform: 'telegram',
    url: 'web.telegram.org',
    caption: {
      en: ['Telegram, in your language', 'Incoming and sent messages are translated automatically.'],
      tr: ['Telegram artık senin dilinde', 'Gelen ve giden mesajlar otomatik çevrilir.']
    },
    contact: { name: 'Dmitri Volkov', initials: 'DV', color: '#3b82f6' },
    lang: ['ru', 'Русский'],
    chats: [
      ['Dmitri Volkov', '#3b82f6', 'Конечно, я оставлю…', '18:04'],
      ['Crypto Daily', '#f97316', 'BTC update', '17:40'],
      ['Elena', '#ec4899', 'Спасибо!', '16:12'],
      ['Travel Club', '#14b8a6', 'New photos', '12:30'],
      ['Omar', '#a855f7', 'See you', 'Tue']
    ],
    messages: [
      { in: true, time: '17:55', text: 'Добрый день! Квартира свободна с 12 по 18 мая?', t: { en: 'Good afternoon! Is the apartment free from May 12 to 18?', tr: 'İyi günler! Daire 12–18 Mayıs arası boş mu?' } },
      { in: false, time: '17:58', text: 'Да, свободна. Цена — 70 евро за ночь, уборка включена.', t: { en: "Yes, it's free. The price is 70 euros per night, cleaning included.", tr: 'Evet, boş. Fiyat gecelik 70 euro, temizlik dahil.' } },
      { in: true, time: '18:01', text: 'Отлично! Можно заехать поздно вечером, около 23:00?', t: { en: 'Great! Can we check in late in the evening, around 11 pm?', tr: 'Harika! Akşam geç saatte, 23:00 civarı giriş yapabilir miyiz?' } },
      { in: false, time: '18:04', text: 'Конечно, я оставлю ключи в сейфе у двери.', t: { en: "Of course, I'll leave the keys in the lockbox by the door.", tr: 'Tabii, anahtarları kapının yanındaki kasaya bırakırım.' } }
    ],
    composer: null
  },

  discord: {
    platform: 'discord',
    url: 'discord.com/channels/@me',
    caption: {
      en: ['Type in your language, send in theirs', 'Press Enter — your message is translated before it is sent.'],
      tr: ['Kendi dilinde yaz, onun dilinde gönder', "Enter'a bas — mesajın gönderilmeden önce çevrilir."]
    },
    contact: { name: 'rafa_gg', initials: 'R', color: '#22c55e' },
    lang: ['pt', 'Português'],
    chats: [
      ['rafa_gg', '#22c55e', '', ''],
      ['Lucas', '#f59e0b', '', ''],
      ['nova', '#ec4899', '', ''],
      ['Squad Night', '#6366f1', '', ''],
      ['mika', '#06b6d4', '', '']
    ],
    messages: [
      { in: true, time: '20:41', text: 'E aí! Bora jogar a ranqueada hoje à noite?', t: { en: 'Hey! Want to play ranked tonight?', tr: 'Selam! Bu akşam dereceli oynayalım mı?' } },
      { in: false, time: '20:42', text: 'Bora! Começo às 21h, pode ser?', t: { en: "Let's go! I start at 9 pm, is that ok?", tr: "Olur! 21:00'de başlıyorum, uyar mı?" } },
      { in: true, time: '20:44', text: 'Fechado. Vou chamar o Lucas também, ele joga de suporte.', t: { en: "Deal. I'll invite Lucas too, he plays support.", tr: "Anlaştık. Lucas'ı da çağırırım, o destek oynuyor." } }
    ],
    composer: { en: 'Perfect, see you in the voice channel!', tr: 'Süper, ses kanalında görüşürüz!' },
    tooltip: true
  },

  instagram: {
    platform: 'instagram',
    url: 'www.instagram.com/direct',
    caption: {
      en: ['Instagram DMs without borders', 'Answer brands and followers in their language.'],
      tr: ["Sınırsız Instagram DM'leri", 'Markalara ve takipçilere kendi dillerinde yanıt ver.']
    },
    contact: { name: 'Giulia Moda', initials: 'GM', color: '#e1306c' },
    lang: ['it', 'Italiano'],
    chats: [
      ['Giulia Moda', '#e1306c', 'Certo, te li invio…', '2m'],
      ['travelwithleo', '#f59e0b', 'Sent a reel', '1h'],
      ['ana.design', '#8b5cf6', 'Gracias 🙌', '3h'],
      ['coffee.lab', '#78350f', 'Liked a message', '1d']
    ],
    messages: [
      { in: true, time: '', text: 'Ciao! Adoro i tuoi contenuti. Ti andrebbe una collaborazione per la nostra nuova collezione?', t: { en: 'Hi! I love your content. Would you be up for a collaboration for our new collection?', tr: 'Merhaba! İçeriklerine bayılıyorum. Yeni koleksiyonumuz için bir iş birliğine ne dersin?' } },
      { in: false, time: '', text: 'Che bello, grazie! Mi mandi i dettagli via email?', t: { en: 'How nice, thank you! Could you send me the details by email?', tr: 'Ne güzel, teşekkürler! Detayları e-postayla gönderir misin?' } },
      { in: true, time: '', text: 'Certo, te li invio entro oggi. 😊', t: { en: "Sure, I'll send them by today. 😊", tr: 'Tabii, bugün içinde gönderiyorum. 😊' } }
    ],
    composer: null
  },

  messenger: {
    platform: 'messenger',
    url: 'www.messenger.com',
    caption: {
      en: ['See what they will read', 'A back-translation preview lets you check the meaning — undo in one click.'],
      tr: ['Karşı tarafın ne okuyacağını gör', 'Geri çeviri önizlemesiyle anlamı kontrol et — tek tıkla geri al.']
    },
    contact: { name: 'Camille Laurent', initials: 'CL', color: '#0ea5e9' },
    lang: ['fr', 'Français'],
    chats: [
      ['Camille Laurent', '#0ea5e9', 'On pourra aussi…', '10:12'],
      ['Marco', '#f97316', 'Ok 👍', '09:40'],
      ['Project Alpha', '#22c55e', 'Meeting notes', 'Yesterday'],
      ['Sara', '#ec4899', 'Haha', 'Mon']
    ],
    messages: [
      { in: true, time: '10:05', text: 'Bonjour ! Est-ce que la réunion de demain est toujours à 10 h ?', t: { en: "Hello! Is tomorrow's meeting still at 10 am?", tr: "Merhaba! Yarınki toplantı hâlâ saat 10'da mı?" } },
      { in: false, time: '10:08', text: "Oui, toujours à 10 h. J'apporterai les nouveaux devis.", t: { en: "Yes, still at 10. I'll bring the new quotes.", tr: "Evet, yine 10'da. Yeni teklifleri getireceğim." } },
      { in: true, time: '10:12', text: 'Super, merci ! On pourra aussi parler du calendrier de livraison ?', t: { en: 'Great, thanks! Can we also talk about the delivery schedule?', tr: 'Süper, teşekkürler! Teslimat takvimini de konuşabilir miyiz?' } }
    ],
    composerTranslated: 'Bien sûr, je préparerai un planning détaillé.',
    preview: { en: 'Of course, I will prepare a detailed schedule.', tr: 'Tabii ki, ayrıntılı bir plan hazırlayacağım.' }
  },

  x: {
    platform: 'x',
    url: 'x.com/i/chat',
    caption: {
      en: ['X messages, translated', 'Talk to your audience worldwide in their language.'],
      tr: ['X mesajları, çevrilmiş', 'Dünyanın her yerindeki takipçilerinle onların dilinde konuş.']
    },
    contact: { name: 'Haruto Tanaka', initials: 'HT', color: '#1d9bf0' },
    lang: ['ja', '日本語'],
    chats: [
      ['Haruto Tanaka', '#1d9bf0', '日本語版の資料は…', '5m'],
      ['Dev Weekly', '#f91880', 'Thanks for sharing!', '2h'],
      ['Priya', '#00ba7c', 'Sounds good', '1d'],
      ['Leo', '#ffd400', 'Link?', '3d']
    ],
    messages: [
      { in: true, time: '', text: 'こんにちは！先日のスレッド、とても参考になりました。', t: { en: 'Hello! Your thread the other day was really helpful.', tr: 'Merhaba! Geçen günkü flood çok faydalı oldu.' } },
      { in: false, time: '', text: 'ありがとうございます！質問があれば気軽にどうぞ。', t: { en: 'Thank you! Feel free to ask if you have any questions.', tr: 'Teşekkürler! Sorun olursa çekinmeden sorabilirsin.' } },
      { in: true, time: '', text: '日本語版の資料はありますか？', t: { en: 'Do you have the materials in Japanese?', tr: 'Materyallerin Japonca versiyonu var mı?' } }
    ],
    composer: { en: "Yes! I'll share the Japanese PDF tomorrow.", tr: 'Evet! Japonca PDF’i yarın paylaşırım.' }
  },

  'facebook-mini': {
    platform: 'messenger',
    mini: 'facebook',
    url: 'www.facebook.com',
    caption: {
      en: ['Works in mini chat windows too', 'Docked Facebook chats get their own language and translations.'],
      tr: ['Mini sohbet pencerelerinde de çalışır', 'Facebook’un alt köşedeki sohbetleri de kendi dilini ve çevirisini alır.']
    },
    contact: { name: 'Ahmed Hassan', initials: 'AH', color: '#16a34a' },
    lang: ['ar', 'العربية'],
    messages: [
      { in: true, text: 'مرحبا! هل ما زال الكرسي متاحًا للبيع؟', t: { en: 'Hi! Is the chair still available?', tr: 'Merhaba! Sandalye hâlâ satılık mı?' } },
      { in: false, text: 'نعم، ما زال متاحًا. يمكنك استلامه غدًا.', t: { en: "Yes, it's still available. You can pick it up tomorrow.", tr: 'Evet, hâlâ satılık. Yarın gelip alabilirsin.' } },
      { in: true, text: 'رائع، سآتي في الساعة الخامسة.', t: { en: "Great, I'll come at five.", tr: 'Harika, saat beşte gelirim.' } }
    ],
    composer: { en: 'See you at five!', tr: 'Saat beşte görüşürüz!' }
  },

  'x-mini': {
    platform: 'x',
    mini: 'x',
    url: 'x.com/home',
    caption: {
      en: ['Chat from anywhere on X', 'The messages drawer on the home page is translated as well.'],
      tr: ["X'in her yerinden sohbet et", 'Ana sayfadaki mesaj çekmecesi de çevrilir.']
    },
    contact: { name: 'Sofia Wagner', initials: 'SW', color: '#7c3aed' },
    lang: ['de', 'Deutsch'],
    messages: [
      { in: true, text: 'Hey! Kommst du nächste Woche auch zur Konferenz nach Berlin?', t: { en: 'Hey! Are you also coming to the conference in Berlin next week?', tr: "Selam! Gelecek hafta Berlin'deki konferansa sen de geliyor musun?" } },
      { in: false, text: 'Ja, ich bin am Dienstag da. Lass uns einen Kaffee trinken!', t: { en: "Yes, I'll be there on Tuesday. Let's grab a coffee!", tr: 'Evet, salı günü oradayım. Bir kahve içelim!' } },
      { in: true, text: 'Sehr gerne! Ich schicke dir meine Nummer.', t: { en: "I'd love to! I'll send you my number.", tr: 'Çok isterim! Sana numaramı gönderiyorum.' } }
    ],
    composer: null
  },

  teams: {
    platform: 'teams',
    url: 'teams.microsoft.com',
    caption: {
      en: ['At work, too', 'Chat with colleagues worldwide on Microsoft Teams in your own language.'],
      tr: ['İş sohbetlerinde de', "Microsoft Teams'te dünyanın dört bir yanındaki iş arkadaşlarınla kendi dilinde yazış."]
    },
    contact: { name: 'Min-jun Park', initials: 'MP', color: '#5b5fc7' },
    lang: ['ko', '한국어'],
    chats: [
      ['Min-jun Park', '#5b5fc7', '좋아요! 릴리스 노트는…', '09:15'],
      ['Design Sync', '#0ea5e9', 'Lena: New mockups', '08:50'],
      ['Sophie Martin', '#ec4899', 'Merci !', 'Yesterday'],
      ['Release Team', '#22c55e', 'Build #482 passed', 'Yesterday'],
      ['Carlos Díaz', '#f59e0b', '👍', 'Mon']
    ],
    messages: [
      { in: true, time: '09:12', text: '좋은 아침이에요! 오늘 오후 배포 일정 아직 3시로 유지되나요?', t: { en: "Good morning! Is this afternoon's release still scheduled for 3 pm?", tr: "Günaydın! Bu öğleden sonraki yayın hâlâ saat 3'te mi?" } },
      { in: false, time: '09:14', text: '네, 3시 그대로예요. 테스트는 모두 통과했어요.', t: { en: 'Yes, still at 3. All the tests have passed.', tr: "Evet, yine 3'te. Testlerin hepsi geçti." } },
      { in: true, time: '09:15', text: '좋아요! 릴리스 노트는 제가 고객팀에 공유할게요.', t: { en: "Great! I'll share the release notes with the customer team.", tr: 'Harika! Sürüm notlarını müşteri ekibiyle ben paylaşırım.' } }
    ],
    composer: { en: "Thanks! I'll post an update in the channel after the release.", tr: 'Teşekkürler! Yayından sonra kanala bir güncelleme yazarım.' }
  },

  voice: {
    platform: 'whatsapp',
    url: 'web.whatsapp.com',
    caption: {
      en: ['Voice notes, transcribed and translated', 'Play a voice message and read it in your language.'],
      tr: ['Sesli mesajlar yazıya dökülür ve çevrilir', 'Sesli mesajı oynat, kendi dilinde oku.']
    },
    contact: { name: 'Mateo Ruiz', initials: 'MR', color: '#ef4444' },
    lang: ['es', 'Español'],
    chats: [
      ['Mateo Ruiz', '#ef4444', '🎤 0:21', '10:17'],
      ['Lucía Fernández', '#f59e0b', '¿El modelo marrón…', '09:32'],
      ['Ahmet Yılmaz', '#10b981', '👍', '09:05'],
      ['Studio Team', '#6366f1', 'Mia: Photos uploaded', 'Yesterday'],
      ['Anna Schmidt', '#8b5cf6', 'Danke schön!', 'Mon']
    ],
    messages: [
      { in: false, time: '10:12', text: 'Te envié las fotos del producto. ¿Las recibiste?', t: { en: 'I sent you the product photos. Did you get them?', tr: 'Ürün fotoğraflarını gönderdim. Ulaştı mı?' } },
      {
        in: true,
        time: '10:17',
        voice: {
          duration: '0:21',
          text: 'Hola, te escribo por el pedido de ayer. ¿Podemos cambiar la dirección de entrega a la oficina? Estoy allí hasta las seis.',
          t: { en: "Hi, I'm writing about yesterday's order. Can we change the delivery address to the office? I'm there until six.", tr: 'Merhaba, dünkü sipariş için yazıyorum. Teslimat adresini ofis olarak değiştirebilir miyiz? Saat altıya kadar oradayım.' }
        }
      }
    ],
    composer: { en: "Sure, send me the office address and I'll update it.", tr: 'Tabii, ofis adresini gönder, güncelleyeyim.' }
  }
};
