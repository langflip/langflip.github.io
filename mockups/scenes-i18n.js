// Additional mockup languages (es, fr, it, ru, ar) merged into CT_MOCK_UI and CT_SCENES.
Object.assign(window.CT_MOCK_UI, {
  de: {
    native: 'DE', nativeName: 'Deutsch', typeMessage: 'Nachricht schreiben', search: 'Suchen', online: 'online',
    voiceLabel: 'Sprachnachricht', undo: 'Original wiederherstellen', backReads: 'Ihr Kontakt wird Folgendes lesen — Rückübersetzung ins Deutsche:',
    btnAuto: 'Wird beim Senden automatisch ins {lang} übersetzt (klicken für Vorschau)',
    feed: 'Was machst du gerade?', messages: 'Nachrichten', forYou: 'Für dich', home: 'Startseite',
    chats: 'Chats', dms: 'Direktnachrichten', following: 'Folge ich', contacts: 'Kontakte'
  },
  es: {
    native: 'ES', nativeName: 'Español', typeMessage: 'Escribe un mensaje', search: 'Buscar', online: 'en línea',
    voiceLabel: 'Mensaje de voz', undo: 'Volver al original', backReads: 'Tu contacto leerá esto — retrotraducción al español:',
    btnAuto: 'Se traducirá automáticamente a {lang} al enviar (clic para previsualizar)',
    feed: '¿Qué estás pensando?', messages: 'Mensajes', forYou: 'Para ti', home: 'Inicio',
    chats: 'Chats', dms: 'Mensajes directos', following: 'Siguiendo', contacts: 'Contactos'
  },
  fr: {
    native: 'FR', nativeName: 'Français', typeMessage: 'Écrivez un message', search: 'Rechercher', online: 'en ligne',
    voiceLabel: 'Message vocal', undo: "Revenir à l'original", backReads: 'Votre contact lira ceci — rétrotraduction en français :',
    btnAuto: 'Sera traduit automatiquement en {lang} à l’envoi (cliquer pour aperçu)',
    feed: 'Quoi de neuf ?', messages: 'Messages', forYou: 'Pour vous', home: 'Accueil',
    chats: 'Discussions', dms: 'Messages privés', following: 'Abonnements', contacts: 'Contacts'
  },
  it: {
    native: 'IT', nativeName: 'Italiano', typeMessage: 'Scrivi un messaggio', search: 'Cerca', online: 'online',
    voiceLabel: 'Messaggio vocale', undo: "Ripristina l'originale", backReads: 'Il contatto leggerà questo — retrotraduzione in italiano:',
    btnAuto: 'Verrà tradotto automaticamente in {lang} all’invio (clicca per anteprima)',
    feed: 'A cosa stai pensando?', messages: 'Messaggi', forYou: 'Per te', home: 'Home',
    chats: 'Chat', dms: 'Messaggi diretti', following: 'Seguiti', contacts: 'Contatti'
  },
  ru: {
    native: 'RU', nativeName: 'Русский', typeMessage: 'Напишите сообщение', search: 'Поиск', online: 'в сети',
    voiceLabel: 'Голосовое сообщение', undo: 'Вернуть оригинал', backReads: 'Собеседник прочтёт это — обратный перевод на русский:',
    btnAuto: 'Будет автоматически переведено на {lang} при отправке (нажмите для предпросмотра)',
    feed: 'Что у вас нового?', messages: 'Сообщения', forYou: 'Для вас', home: 'Главная',
    chats: 'Чаты', dms: 'Личные сообщения', following: 'Подписки', contacts: 'Контакты'
  },
  ar: {
    native: 'AR', nativeName: 'العربية', typeMessage: 'اكتب رسالة', search: 'بحث', online: 'متصل',
    voiceLabel: 'رسالة صوتية', undo: 'العودة إلى الأصل', backReads: 'سيقرأ الطرف الآخر هذا — الترجمة العكسية للعربية:',
    btnAuto: 'ستُترجم تلقائيًا إلى {lang} عند الإرسال (انقر للمعاينة)',
    feed: 'بم تفكر؟', messages: 'الرسائل', forYou: 'لك', home: 'الرئيسية',
    chats: 'المحادثات', dms: 'الرسائل المباشرة', following: 'أتابعهم', contacts: 'جهات الاتصال'
  }
});

(() => {
  const T = {
    whatsapp: {
      m: [
        { de: 'Hallo! Ich habe deine Ledertaschen auf Instagram gesehen. Liefert ihr nach Madrid?', es: '¡Hola! Vi tus bolsos de cuero en Instagram. ¿Hacen envíos a Madrid?', fr: 'Bonjour ! J’ai vu vos sacs en cuir sur Instagram. Livrez-vous à Madrid ?', it: 'Ciao! Ho visto le tue borse in pelle su Instagram. Spedite a Madrid?', ru: 'Привет! Увидел ваши кожаные сумки в Instagram. Доставляете в Мадрид?', ar: 'مرحبًا! رأيت حقائبك الجلدية على إنستغرام. هل تشحنون إلى مدريد؟' },
        { de: 'Na klar! Der Versand nach Spanien dauert 3–5 Tage und ist ab 80 € kostenlos.', es: '¡Claro! El envío a España tarda 3–5 días y es gratis a partir de 80 €.', fr: 'Bien sûr ! La livraison en Espagne prend 3 à 5 jours et est gratuite dès 80 €.', it: 'Certo! La spedizione in Spagna richiede 3–5 giorni ed è gratuita sopra gli 80 €.', ru: 'Конечно! Доставка в Испанию занимает 3–5 дней и бесплатна от 80 €.', ar: 'بالطبع! الشحن إلى إسبانيا يستغرق 3–5 أيام ومجاني للطلبات فوق 80 يورو.' },
        { de: 'Perfekt. Ist das braune Modell noch in großer Größe verfügbar?', es: 'Perfecto. ¿El modelo marrón todavía está disponible en tamaño grande?', fr: 'Parfait. Le modèle marron est-il toujours disponible en grande taille ?', it: 'Perfetto. Il modello marrone è ancora disponibile in taglia grande?', ru: 'Отлично. Коричневая модель всё ещё есть в большом размере?', ar: 'ممتاز. هل الموديل البني لا يزال متوفرًا بالحجم الكبير؟' }
      ],
      composer: { de: 'Ja, wir haben noch 2 Stück. Soll ich dir eins zurücklegen?', es: 'Sí, nos quedan 2. ¿Te reservo uno?', fr: 'Oui, il nous en reste 2. Je vous en réserve un ?', it: 'Sì, ne restano 2. Te ne metto via uno?', ru: 'Да, осталось 2 штуки. Забронировать для вас одну?', ar: 'نعم، تبقّى قطعتان. هل أحجز لك واحدة؟' }
    },
    telegram: {
      m: [
        { de: 'Guten Tag! Ist die Wohnung vom 12. bis 18. Mai frei?', es: '¡Buenas tardes! ¿El apartamento está libre del 12 al 18 de mayo?', fr: 'Bonjour ! L’appartement est-il libre du 12 au 18 mai ?', it: 'Buongiorno! L’appartamento è libero dal 12 al 18 maggio?', ru: 'Добрый день! Квартира свободна с 12 по 18 мая?', ar: 'مساء الخير! هل الشقة متاحة من 12 إلى 18 مايو؟' },
        { de: 'Ja, sie ist frei. Der Preis beträgt 70 Euro pro Nacht inklusive Reinigung.', es: 'Sí, está libre. El precio es de 70 euros por noche, limpieza incluida.', fr: 'Oui, il est libre. Le tarif est de 70 euros la nuit, ménage inclus.', it: 'Sì, è libero. Il prezzo è 70 euro a notte, pulizie incluse.', ru: 'Да, свободна. Цена — 70 евро за ночь, уборка включена.', ar: 'نعم، متاحة. السعر 70 يورو لليلة، شامل التنظيف.' },
        { de: 'Super! Können wir spät abends gegen 23 Uhr einchecken?', es: '¡Genial! ¿Podemos entrar tarde por la noche, sobre las 23:00?', fr: 'Super ! Peut-on arriver tard le soir, vers 23 h ?', it: 'Ottimo! Possiamo fare il check-in tardi la sera, verso le 23?', ru: 'Отлично! Можно заехать поздно вечером, около 23:00?', ar: 'رائع! هل يمكننا تسجيل الدخول متأخرًا حوالي الساعة 11 مساءً؟' },
        { de: 'Klar, ich hinterlege die Schlüssel im Schlüsselsafe neben der Tür.', es: 'Claro, dejaré las llaves en la caja de seguridad junto a la puerta.', fr: 'Bien sûr, je laisserai les clés dans la boîte à clés près de la porte.', it: 'Certo, lascerò le chiavi nella cassetta di sicurezza vicino alla porta.', ru: 'Конечно, я оставлю ключи в сейфе у двери.', ar: 'بالتأكيد، سأترك المفاتيح في الصندوق الآمن بجانب الباب.' }
      ]
    },
    discord: {
      m: [
        { de: 'Hey! Spielen wir heute Abend ein paar Ranglisten-Matches?', es: '¡Hey! ¿Jugamos unas clasificatorias esta noche?', fr: 'Salut ! On se fait de la classée ce soir ?', it: 'Ehi! Giochiamo una classificata stasera?', ru: 'Привет! Пойдём в рейтинг сегодня вечером?', ar: 'أهلًا! هل نلعب جولة مصنّفة الليلة؟' },
        { de: 'Bin dabei! Ich starte um 21 Uhr, passt dir das?', es: '¡Vamos! Empiezo a las 21:00, ¿te viene bien?', fr: 'Carrément ! Je commence à 21 h, ça te va ?', it: 'Ci sto! Inizio alle 21, ti va bene?', ru: 'Погнали! Я начинаю в 21:00, норм?', ar: 'هيا بنا! أبدأ الساعة 9 مساءً، هل يناسبك؟' },
        { de: 'Abgemacht. Ich lade auch Lucas ein, er spielt Support.', es: 'Hecho. Invitaré también a Lucas, juega de soporte.', fr: 'Parfait. J’invite aussi Lucas, il joue support.', it: 'Affare fatto. Chiamo anche Lucas, gioca supporto.', ru: 'Договорились. Позову ещё Лукаса, он играет саппортом.', ar: 'اتفقنا. سأدعو لوكاس أيضًا، فهو يلعب كداعم.' }
      ],
      composer: { de: 'Super, wir sehen uns im Sprachkanal!', es: '¡Perfecto, nos vemos en el canal de voz!', fr: 'Super, on se retrouve en vocal !', it: 'Perfetto, ci vediamo nel canale vocale!', ru: 'Супер, увидимся в голосовом канале!', ar: 'ممتاز، نلتقي في القناة الصوتية!' }
    },
    instagram: {
      m: [
        { de: 'Hi! Ich liebe deine Inhalte. Hättest du Lust auf eine Kooperation für unsere neue Kollektion?', es: '¡Hola! Me encanta tu contenido. ¿Te gustaría colaborar para nuestra nueva colección?', fr: 'Salut ! J’adore ton contenu. Ça te dirait une collaboration pour notre nouvelle collection ?', it: 'Ciao! Adoro i tuoi contenuti. Ti andrebbe una collaborazione per la nostra nuova collezione?', ru: 'Привет! Обожаю твой контент. Хочешь сделать коллаборацию для нашей новой коллекции?', ar: 'مرحبًا! أحب محتواك كثيرًا. هل ترغب بالتعاون معنا لمجموعتنا الجديدة؟' },
        { de: 'Oh wie schön, danke! Kannst du mir die Details per E-Mail schicken?', es: '¡Qué bien, gracias! ¿Me envías los detalles por correo?', fr: 'Trop bien, merci ! Tu peux m’envoyer les détails par e-mail ?', it: 'Che bello, grazie! Mi mandi i dettagli via email?', ru: 'Как здорово, спасибо! Пришлёшь детали на почту?', ar: 'رائع جدًا، شكرًا لك! هل يمكنك إرسال التفاصيل عبر البريد الإلكتروني؟' },
        { de: 'Klar, ich schicke sie dir noch heute. 😊', es: 'Claro, te los envío hoy mismo. 😊', fr: 'Bien sûr, je te les envoie aujourd’hui. 😊', it: 'Certo, te li invio entro oggi. 😊', ru: 'Конечно, отправлю сегодня. 😊', ar: 'بالتأكيد، سأرسلها لك اليوم. 😊' }
      ]
    },
    messenger: {
      m: [
        { de: 'Hallo! Bleibt es bei unserem Meeting morgen um 10 Uhr?', es: '¡Hola! ¿La reunión de mañana sigue siendo a las 10:00?', fr: 'Bonjour ! Est-ce que la réunion de demain est toujours à 10 h ?', it: 'Ciao! La riunione di domani è ancora alle 10?', ru: 'Привет! Завтрашняя встреча всё ещё в 10 утра?', ar: 'مرحبًا! هل اجتماع الغد لا يزال الساعة العاشرة صباحًا؟' },
        { de: 'Ja, weiterhin um 10 Uhr. Ich bringe die neuen Angebote mit.', es: 'Sí, sigue a las 10:00. Traeré los nuevos presupuestos.', fr: "Oui, toujours à 10 h. J'apporterai les nouveaux devis.", it: 'Sì, sempre alle 10. Porterò i nuovi preventivi.', ru: 'Да, всё ещё в 10. Я принесу новые сметы.', ar: 'نعم، لا يزال في العاشرة. سأحضر عروض الأسعار الجديدة.' },
        { de: 'Super, danke! Können wir auch über den Lieferplan sprechen?', es: '¡Genial, gracias! ¿También podemos hablar del calendario de entregas?', fr: 'Super, merci ! On pourra aussi parler du calendrier de livraison ?', it: 'Ottimo, grazie! Possiamo parlare anche del calendario delle consegne?', ru: 'Отлично, спасибо! Обсудим ещё график поставок?', ar: 'رائع، شكرًا! هل يمكننا مناقشة جدول التسليم أيضًا؟' }
      ],
      preview: { de: 'Selbstverständlich, ich bereite einen detaillierten Zeitplan vor.', es: 'Por supuesto, prepararé un calendario detallado.', fr: 'Bien sûr, je préparerai un planning détaillé.', it: 'Certo, preparerò un programma dettagliato.', ru: 'Конечно, я подготовлю подробный график.', ar: 'بالطبع، سأجهّز جدولًا تفصيليًا.' }
    },
    x: {
      m: [
        { de: 'Hallo! Dein Thread neulich war extrem hilfreich.', es: '¡Hola! Tu hilo del otro día fue muy útil.', fr: 'Bonjour ! Votre fil de l’autre jour m’a beaucoup aidé.', it: 'Ciao! Il tuo thread dell’altro giorno è stato utilissimo.', ru: 'Привет! Твой недавний тред оказался очень полезным.', ar: 'مرحبًا! سلسلتك السابقة كانت مفيدة جدًا.' },
        { de: 'Danke! Frag gern nach, wenn du Fragen hast.', es: '¡Gracias! Pregunta con confianza si tienes dudas.', fr: 'Merci ! N’hésitez pas si vous avez des questions.', it: 'Grazie! Chiedi pure se hai domande.', ru: 'Спасибо! Спрашивай, если будут вопросы.', ar: 'شكرًا لك! لا تتردد في طرح أي سؤال.' },
        { de: 'Hast du das Material auch auf Japanisch?', es: '¿Tienes el material en japonés?', fr: 'Avez-vous les documents en japonais ?', it: 'Hai il materiale in giapponese?', ru: 'У тебя есть материалы на японском?', ar: 'هل تتوفر لديك المواد باللغة اليابانية؟' }
      ],
      composer: { de: 'Ja! Ich teile morgen das japanische PDF.', es: '¡Sí! Mañana comparto el PDF en japonés.', fr: 'Oui ! Je partage le PDF en japonais demain.', it: 'Sì! Domani condivido il PDF in giapponese.', ru: 'Да! Завтра поделюсь PDF на японском.', ar: 'نعم! سأشارك ملف PDF باليابانية غدًا.' }
    },
    'facebook-mini': {
      m: [
        { de: 'Hallo! Ist der Stuhl noch verfügbar?', es: '¡Hola! ¿La silla sigue disponible?', fr: 'Bonjour ! La chaise est-elle toujours disponible ?', it: 'Ciao! La sedia è ancora disponibile?', ru: 'Привет! Стул ещё продаётся?', ar: 'مرحبًا! هل الكرسي لا يزال متاحًا؟' },
        { de: 'Ja, er ist noch da. Du kannst ihn morgen abholen.', es: 'Sí, sigue disponible. Puedes recogerla mañana.', fr: 'Oui, toujours disponible. Vous pouvez passer demain.', it: 'Sì, è disponibile. Puoi ritirarla domani.', ru: 'Да, ещё есть. Можно забрать завтра.', ar: 'نعم، لا يزال متاحًا. يمكنك استلامه غدًا.' },
        { de: 'Super, ich komme um fünf vorbei.', es: 'Genial, pasaré a las cinco.', fr: 'Super, je passe à 17 h.', it: 'Perfetto, passo alle cinque.', ru: 'Отлично, приеду в пять.', ar: 'رائع، سآتي في الساعة الخامسة.' }
      ],
      composer: { de: 'Bis um fünf!', es: '¡Nos vemos a las cinco!', fr: 'À 17 h !', it: 'Ci vediamo alle cinque!', ru: 'Увидимся в пять!', ar: 'أراك في الخامسة!' }
    },
    'x-mini': {
      m: [
        { de: 'Hey! Bist du nächste Woche auch auf der Konferenz in Berlin?', es: '¡Hey! ¿Tú también vas la semana que viene a la conferencia en Berlín?', fr: 'Salut ! Tu viens aussi à la conférence à Berlin la semaine prochaine ?', it: 'Ehi! Vieni anche tu alla conferenza a Berlino la prossima settimana?', ru: 'Привет! Ты тоже едешь на конференцию в Берлин на следующей неделе?', ar: 'مرحبًا! هل ستحضر مؤتمر برلين الأسبوع القادم أيضًا؟' },
        { de: 'Ja, ich bin ab Dienstag dort. Lass uns einen Kaffee trinken!', es: 'Sí, estaré allí el martes. ¡Tomemos un café!', fr: 'Oui, j’y serai mardi. Prenons un café !', it: 'Sì, ci sono martedì. Prendiamo un caffè!', ru: 'Да, буду во вторник. Давай выпьем кофе!', ar: 'نعم، سأكون هناك يوم الثلاثاء. لنشرب القهوة معًا!' },
        { de: 'Sehr gern! Ich schicke dir meine Nummer.', es: '¡Me encantaría! Te envío mi número.', fr: 'Avec plaisir ! Je t’envoie mon numéro.', it: 'Volentieri! Ti mando il mio numero.', ru: 'С удовольствием! Отправляю свой номер.', ar: 'بكل سرور! سأرسل لك رقمي.' }
      ]
    },
    teams: {
      m: [
        { de: 'Guten Morgen! Bleibt das Release heute Nachmittag bei 15 Uhr?', es: '¡Buenos días! ¿El lanzamiento de esta tarde sigue a las 15:00?', fr: 'Bonjour ! La mise en production de cet après-midi est toujours prévue à 15 h ?', it: 'Buongiorno! Il rilascio di oggi pomeriggio è ancora alle 15?', ru: 'Доброе утро! Релиз сегодня днём всё ещё в 15:00?', ar: 'صباح الخير! هل لا يزال إطلاق الإصدار بعد الظهر في الساعة الثالثة؟' },
        { de: 'Ja, weiterhin um 15 Uhr. Alle Tests sind bestanden.', es: 'Sí, sigue a las 15:00. Todas las pruebas han pasado.', fr: 'Oui, toujours à 15 h. Tous les tests sont passés.', it: 'Sì, sempre alle 15. Tutti i test sono passati.', ru: 'Да, всё ещё в 15:00. Все тесты пройдены.', ar: 'نعم، لا يزال في الثالثة. نجحت جميع الاختبارات.' },
        { de: 'Super! Ich teile die Release Notes mit dem Kundenteam.', es: '¡Genial! Compartiré las notas de la versión con el equipo de clientes.', fr: 'Super ! Je partage les notes de version avec l’équipe client.', it: 'Ottimo! Condivido io le note di rilascio con il team clienti.', ru: 'Отлично! Я поделюсь заметками о релизе с командой по работе с клиентами.', ar: 'رائع! سأشارك ملاحظات الإصدار مع فريق العملاء.' }
      ],
      composer: { de: 'Danke! Nach dem Release poste ich ein Update im Kanal.', es: '¡Gracias! Publicaré una actualización en el canal después del lanzamiento.', fr: 'Merci ! Je posterai un point dans le canal après la mise en production.', it: 'Grazie! Dopo il rilascio scrivo un aggiornamento nel canale.', ru: 'Спасибо! После релиза напишу апдейт в канале.', ar: 'شكرًا! سأنشر تحديثًا في القناة بعد الإطلاق.' }
    },
    voice: {
      m: [
        { de: 'Ich habe dir die Produktfotos geschickt. Sind sie angekommen?', es: 'Te envié las fotos del producto. ¿Las recibiste?', fr: 'Je vous ai envoyé les photos du produit. Vous les avez reçues ?', it: 'Ti ho inviato le foto del prodotto. Le hai ricevute?', ru: 'Я отправил фото товара. Вы их получили?', ar: 'أرسلت لك صور المنتج. هل وصلتك؟' }
      ],
      voice: {
        de: 'Hallo, ich melde mich wegen der Bestellung von gestern. Können wir die Lieferadresse ins Büro ändern? Ich bin bis sechs Uhr dort.',
        es: 'Hola, te escribo por el pedido de ayer. ¿Podemos cambiar la dirección de entrega a la oficina? Estoy allí hasta las seis.',
        fr: 'Bonjour, j’écris au sujet de la commande d’hier. Peut-on changer l’adresse de livraison pour le bureau ? J’y suis jusqu’à 18 h.',
        it: 'Ciao, ti scrivo per l’ordine di ieri. Possiamo cambiare l’indirizzo di consegna in ufficio? Sono lì fino alle sei.',
        ru: 'Привет, пишу по поводу вчерашнего заказа. Можно поменять адрес доставки на офис? Я там до шести.',
        ar: 'مرحبًا، أتواصل بخصوص طلب الأمس. هل يمكننا تغيير عنوان التوصيل إلى المكتب؟ سأكون هناك حتى السادسة.'
      },
      composer: { de: 'Klar, schick mir die Büroadresse und ich aktualisiere sie.', es: 'Claro, envíame la dirección de la oficina y la actualizo.', fr: 'Bien sûr, envoyez-moi l’adresse du bureau et je la mets à jour.', it: 'Certo, mandami l’indirizzo dell’ufficio e lo aggiorno.', ru: 'Конечно, пришлите адрес офиса, и я обновлю заказ.', ar: 'بالتأكيد، أرسل لي عنوان المكتب وسأقوم بتحديثه.' }
    }
  };

  for (const [id, data] of Object.entries(T)) {
    const s = window.CT_SCENES[id];
    if (!s) continue;
    if (data.m) data.m.forEach((tr, i) => s.messages[i]?.t && Object.assign(s.messages[i].t, tr));
    if (data.voice && s.messages[1]?.voice?.t) Object.assign(s.messages[1].voice.t, data.voice);
    if (data.composer && s.composer) Object.assign(s.composer, data.composer);
    if (data.preview && s.preview) Object.assign(s.preview, data.preview);
  }
})();
