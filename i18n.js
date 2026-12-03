// Lightweight UI translation layer for the shared GONMA app. User-entered names
// and service descriptions remain as entered; only interface copy is translated.
(() => {
  const words = {
    'одно приложение — все услуги':['one app for every service','մեկ հավելված՝ բոլոր ծառայությունների համար'], 'Логотип GONMA':['GONMA logo','GONMA-ի լոգոտիպ'],
    'Язык интерфейса':['Interface language','Ինտերֆեյսի լեզու'], 'Выйти':['Log out','Ելք'],
    'Салоны красоты и косметология':['Beauty salons and cosmetology','Գեղեցկության սրահներ և կոսմետոլոգիա'],
    'Стоматология':['Dentistry','Ատամնաբուժություն'], 'Ветеринарные клиники':['Veterinary clinics','Անասնաբուժական կլինիկաներ'],
    'Медицинские кабинеты':['Medical practices','Բժշկական կենտրոններ'], 'Фитнес и студии':['Fitness and studios','Ֆիթնես և ստուդիաներ'],
    'Обучение и репетиторы':['Education and tutoring','Կրթություն և կրկնուսուցում'], 'Автосервис':['Auto service','Ավտոսպասարկում'],
    'Другая организация':['Other organization','Այլ կազմակերպություն'], 'Сфера деятельности':['Business type','Գործունեության ոլորտ'],
    'Сервер не запущен':['Server is not running','Սերվերը գործարկված չէ'],
    'Запусти Start-Atelier.bat и открой приложение по адресу 127.0.0.1:5000.':['Start Start-Atelier.bat and open the app at 127.0.0.1:5000.','Գործարկեք Start-Atelier.bat-ը և բացեք հավելվածը 127.0.0.1:5000 հասցեով։'],
    'Одна система для вашей организации':['One system for your organization','Մեկ համակարգ ձեր կազմակերպության համար'],
    'Записи, команда, услуги и понятный расчёт оплаты — для салона, клиники, студии или сервиса.':['Bookings, staff, services, and clear pay calculations for salons, clinics, studios, and service businesses.','Գրանցումներ, աշխատակազմ, ծառայություններ և վճարումների հստակ հաշվարկ՝ սրահների, կլինիկաների, ստուդիաների և սպասարկման կենտրոնների համար։'],
    'Вход администратора':['Administrator sign in','Մուտք ադմինիստրատորի համար'], 'Вход сотрудника':['Staff sign in','Մուտք աշխատակցի համար'],
    'Создать организацию':['Create an organization','Ստեղծել կազմակերպություն'], 'Я клиент':['I am a client','Ես հաճախորդ եմ'],
    'Войти':['Sign in','Մուտք'], 'Войти как сотрудник':['Sign in as staff','Մուտք գործել որպես աշխատակից'],
    'Рабочий email сотрудника':['Staff work email','Աշխատակցի աշխատանքային էլ․ փոստ'], 'Email':['Email','Էլ․ փոստ'], 'Пароль':['Password','Գաղտնաբառ'],
    'Ваше имя':['Your name','Ձեր անունը'], 'Название организации':['Organization name','Կազմակերպության անվանումը'], 'Город':['City','Քաղաք'],
    'Email администратора':['Administrator email','Ադմինիստրատորի էլ․ փոստ'], 'Пароль, минимум 10 символов':['Password, at least 10 characters','Գաղտնաբառ՝ առնվազն 10 նիշ'],
    'Создать рабочее пространство':['Create workspace','Ստեղծել աշխատանքային տարածք'], 'Выберите организацию':['Choose an organization','Ընտրեք կազմակերպությունը'],
    'Пароль, минимум 8 символов':['Password, at least 8 characters','Գաղտնաբառ՝ առնվազն 8 նիշ'], 'Создать аккаунт клиента':['Create client account','Ստեղծել հաճախորդի հաշիվ'],
    'Администратор':['Administrator','Ադմինիստրատոր'], 'Моя организация':['My organization','Իմ կազմակերպությունը'], 'рабочее пространство администратора':['administrator workspace','ադմինիստրատորի աշխատանքային տարածք'],
    'Записи':['Bookings','Գրանցումներ'], 'Команда и оплата':['Staff and payroll','Աշխատակազմ և վճարումներ'], 'Услуги и цены':['Services and prices','Ծառայություններ և գներ'],
    'Администраторы':['Administrators','Ադմինիստրատորներ'], 'Добавить':['Add','Ավելացնել'], 'Записи клиентов':['Client bookings','Հաճախորդների գրանցումներ'],
    'Заявки из клиентского приложения':['Requests from the client app','Հարցումներ հաճախորդների հավելվածից'], 'Дата / время':['Date / time','Ամսաթիվ / ժամ'], 'Дата и время':['Date and time','Ամսաթիվ և ժամ'],
    'Клиент':['Client','Հաճախորդ'], 'Услуга':['Service','Ծառայություն'], 'Специалист':['Specialist','Մասնագետ'], 'Сотрудник':['Staff member','Աշխատակից'],
    'Цена':['Price','Գին'], 'Статус':['Status','Կարգավիճակ'], 'Пока нет записей клиентов.':['There are no client bookings yet.','Հաճախորդների գրանցումներ դեռ չկան։'],
    'Записей сегодня':['Bookings today','Գրանցումներ այսօր'], 'Завершено':['Completed','Ավարտված է'], 'Выручка':['Revenue','Եկամուտ'], 'К выплате с услуг':['Service commission due','Ծառայությունների դիմաց վճարման ենթակա'],
    'Команда и расчёт оплаты':['Staff and pay calculation','Աշխատակազմ և վճարումների հաշվարկ'],
    'Комбинируй базу за смену или месяц, процент и бонус за привлечённого клиента':['Combine shift or monthly base pay with commission and a referral bonus','Համադրեք հերթափոխի կամ ամսական բազային վճարը միջնորդավճարի և նոր հաճախորդի բոնուսի հետ'],
    'Схема':['Pay plan','Վճարման սխեմա'], 'Ставка / месяц':['Rate / month','Դրույքաչափ / ամիս'], 'Процент':['Commission','Տոկոս'], 'За клиента':['Per client','Հաճախորդի համար'],
    'Смена сегодня':['Shift today','Հերթափոխն այսօր'], 'За смену':['Per shift','Հերթափոխի համար'], 'Оклад':['Monthly salary','Ամսական աշխատավարձ'], 'Без базы':['No base pay','Առանց բազային վճարի'],
    'Отмечена':['Marked','Նշված է'], 'Отметить':['Mark','Նշել'], 'Работает':['Active','Աշխատում է'], 'Скрыт':['Hidden','Թաքցված է'],
    'Схема сотрудника задаётся сочетанием компонентов. Например: оклад + 20% с услуг; смена + процент; процент + бонус за нового клиента.':['Staff pay can combine different components, such as salary plus 20% commission, shift pay plus commission, or commission plus a new-client bonus.','Աշխատավարձը կարող է համադրել մի քանի բաղադրիչ՝ օրինակ ամսական աշխատավարձ և 20% միջնորդավճար, հերթափոխի վճար և տոկոս, կամ տոկոս և նոր հաճախորդի բոնուս։'],
    'Добавьте первого сотрудника.':['Add your first staff member.','Ավելացրեք առաջին աշխատակցին։'], 'Услуги, приёмы и цены':['Services, appointments, and prices','Ծառայություններ, այցեր և գներ'],
    'Прайс организации — клиент видит его в приложении':['The client can view your price list in the app','Հաճախորդը կարող է տեսնել ձեր գնացուցակը հավելվածում'],
    'Категория':['Category','Կատեգորիա'], 'Время':['Time','Ժամ'], 'В каталоге':['In catalog','Կատալոգում'], 'мин':['min','րոպե'], 'Да':['Yes','Այո'], 'Скрыта':['Hidden','Թաքցված է'],
    'Добавьте первую услугу.':['Add your first service.','Ավելացրեք առաջին ծառայությունը։'], 'Доступ администраторов':['Administrator access','Ադմինիստրատորների մուտք'],
    'У каждого администратора собственный логин и пароль':['Each administrator has a separate username and password','Յուրաքանչյուր ադմինիստրատոր ունի առանձին մուտքանուն և գաղտնաբառ'],
    'Добавьте администратора организации. Его аккаунт увидит только данные этой организации.':['Add an organization administrator. Their account will only access this organization’s data.','Ավելացրեք կազմակերպության ադմինիստրատոր։ Նրա հաշիվը հասանելի կլինի միայն այս կազմակերպության տվյալներին։'],
    'Закрыть':['Close','Փակել'], 'Сохранить':['Save','Պահպանել'], 'Имя':['Name','Անուն'], 'Специализация / должность':['Specialty / role','Մասնագիտացում / պաշտոն'],
    'Фиксированная часть':['Fixed pay','Հաստատուն վճար'], 'Нет':['None','Չկա'], 'За выход / смену':['Per workday / shift','Աշխատանքային օրվա / հերթափոխի համար'], 'Месячный оклад':['Monthly salary','Ամսական աշխատավարձ'],
    'Сумма фиксированной части, ₽':['Fixed amount, ₽','Հաստատուն գումար, ₽'], 'Процент от выполненных услуг, %':['Commission on completed services, %','Կատարված ծառայությունների տոկոսը, %'],
    'Бонус за привлечённого клиента, ₽':['Bonus for a referred client, ₽','Ներգրավված հաճախորդի բոնուս, ₽'], 'Новый сотрудник':['New staff member','Նոր աշխատակից'],
    'Новая услуга / приём / работа':['New service / appointment / job','Նոր ծառայություն / այց / աշխատանք'], 'Название':['Name','Անվանում'], 'Длительность, минут':['Duration, minutes','Տևողություն, րոպե'], 'Цена, ₽':['Price, ₽','Գին, ₽'],
    'Новый администратор':['New administrator','Նոր ադմինիստրատոր'], 'Email для входа':['Sign-in email','Մուտքի էլ․ փոստ'], 'Пароль (минимум 10 символов)':['Password (at least 10 characters)','Գաղտնաբառ (առնվազն 10 նիշ)'],
    'Прайс и специалисты':['Prices and specialists','Գներ և մասնագետներ'], 'Записаться':['Book an appointment','Գրանցվել'], 'Мои записи':['My bookings','Իմ գրանցումները'], 'Прайс пока не заполнен.':['The price list is not available yet.','Գնացուցակը դեռ լրացված չէ։'],
    'Специалисты':['Specialists','Մասնագետներ'], 'Список специалистов пока не заполнен.':['No specialists have been added yet.','Մասնագետներ դեռ ավելացված չեն։'],
    'Организация пока не настроила прайс или специалистов.':['The organization has not set up its prices or specialists yet.','Կազմակերպությունը դեռ չի ավելացրել գները կամ մասնագետներին։'],
    'Запись':['Appointment','Գրանցում'], 'Выберите услугу, специалиста и удобное время. Организация подтвердит запись.':['Choose a service, specialist, and a convenient time. The organization will confirm your booking.','Ընտրեք ծառայությունը, մասնագետին և հարմար ժամը։ Կազմակերպությունը կհաստատի գրանցումը։'],
    'Дата':['Date','Ամսաթիվ'], 'Кто вас пригласил? (необязательно)':['Who referred you? (optional)','Ո՞վ է ձեզ հրավիրել (ըստ ցանկության)'], 'Не указывать':['Prefer not to say','Չնշել'], 'Отправить заявку':['Submit request','Ուղարկել հայտը'],
    'Заявка отправлена. Статус можно посмотреть в «Мои записи».':['Request sent. Check its status under “My bookings”.','Հայտն ուղարկվեց։ Կարգավիճակը կարող եք տեսնել «Իմ գրանցումները» բաժնում։'],
    'Записей пока нет.':['No bookings yet.','Գրանցումներ դեռ չկան։'], 'Уведомления':['Notifications','Ծանուցումներ'], 'Прочитать всё':['Mark all as read','Նշել բոլորը որպես կարդացված'], 'Пока уведомлений нет.':['No notifications yet.','Ծանուցումներ դեռ չկան։'],
    'Мессенджер':['Messenger','Հաղորդագրություններ'], 'Сообщения':['Messages','Հաղորդագրություններ'], 'Напишите сообщение…':['Write a message…','Գրեք հաղորդագրություն…'], 'Отправить':['Send','Ուղարկել'],
    'Ожидает':['Pending','Սպասում է'], 'Подтверждена':['Confirmed','Հաստատված է'], 'Подтверждено':['Confirmed','Հաստատված է'], 'Завершена':['Completed','Ավարտված է'], 'Отменена':['Cancelled','Չեղարկված է'],
    'Пришел':['Arrived','Ներկայացել է'], 'Оплачена':['Paid','Վճարված է'], 'Оплачено':['Paid','Վճարված է'], 'Не удалось выполнить запрос':['The request could not be completed','Չհաջողվեց կատարել հարցումը'],
    'Календарь':['Calendar','Օրացույց'], 'Календарный журнал':['Calendar journal','Օրացույց'], 'День':['Day','Օր'], 'Неделя':['Week','Շաբաթ'], 'Месяц':['Month','Ամիս'], 'Все записи':['All bookings','Բոլոր գրանցումները'], 'Все специалисты':['All specialists','Բոլոր մասնագետները'],
    'Пациенты':['Clients','Հաճախորդներ'], 'История посещений':['Visit history','Այցերի պատմություն'], 'Комментарий специалисту':['Note for specialist','Նշում մասնագետին'], 'Оставить комментарий':['Add a note','Ավելացնել նշում'],
    'Абонементы':['Packages','Փաթեթներ'], 'Оформить абонемент':['Create a package','Ստեղծել փաթեթ'], 'Мои абонементы':['My packages','Իմ փաթեթները'], 'Остаток':['Remaining','Մնացորդ'], 'Куплен':['Purchased','Գնված է'],
    'Удалить':['Delete','Ջնջել'], 'Изменить':['Edit','Խմբագրել'], 'Отмена':['Cancel','Չեղարկել'], 'Подтвердить':['Confirm','Հաստատել'],
    'Все контакты':['All contacts','Բոլոր կոնտակտները'], 'Клиенты':['Clients','Հաճախորդներ'],
    'Сотрудники':['Staff','Աշխատակիցներ'], 'Открыть мессенджер':['Open messenger','Բացել հաղորդագրությունները'], 'Мессенджер':['Messenger','Հաղորդագրություններ'],
    'Закрыть':['Close','Փակել'], 'Найти контакт':['Find a contact','Գտնել կոնտակտ'], 'Тип контакта':['Contact type','Կոնտակտի տեսակը'], 'Выберите контакт':['Choose a contact','Ընտրեք կոնտակտ'],
    'Выберите контакт, чтобы начать переписку':['Choose a contact to start chatting','Ընտրեք կոնտակտ՝ հաղորդագրություն սկսելու համար'], 'Напишите сообщение':['Write a message','Գրեք հաղորդագրություն'],
    'непрочитанных сообщений':['unread messages','չկարդացված հաղորդագրություն'], 'Начать переписку':['Start a conversation','Սկսել զրույցը'], 'Контактов пока нет':['No contacts yet','Կոնտակտներ դեռ չկան'],
    'Выберите доступного контакта слева':['Choose an available contact on the left','Ձախ կողմում ընտրեք հասանելի կոնտակտը'], 'Здесь появятся сообщения. Напишите первым.':['Messages will appear here. Send the first one.','Հաղորդագրությունները կհայտնվեն այստեղ։ Ուղարկեք առաջինը։'],
    'Не удалось открыть приложение':['Could not open the app','Չհաջողվեց բացել հավելվածը'], 'Команда и оплата':['Staff and payroll','Աշխատակազմ և վճարումներ'], 'Зарплаты':['Payroll','Աշխատավարձեր'],
    'Абонементы':['Packages','Փաթեթներ'], 'Пациенты':['Clients','Հաճախորդներ'], 'Комментарий администратора:':['Administrator note:','Ադմինիստրատորի նշում՝'],
    'аннулирован':['cancelled','չեղարկված է'], 'осталось процедур:':['procedures remaining:','մնացել է այցելություն՝'], 'Пришел':['Arrived','Ներկայացել է'], 'Изменить время/цену':['Change time / price','Փոխել ժամը / գինը'],
    'Комментарий специалисту (необязательно)':['Note for specialist (optional)','Նշում մասնագետին (ըստ ցանկության)'], 'Например: уточнить аллергии. Оставьте пустым, если комментарий не нужен.':['For example: check allergies. Leave blank if no note is needed.','Օրինակ՝ ճշտել ալերգիաները։ Եթե նշում պետք չէ, թողեք դատարկ։'],
    'Жёлтый':['Yellow','Դեղին'], 'Синий':['Blue','Կապույտ'], 'Розовый':['Pink','Վարդագույն'], 'Зелёный':['Green','Կանաչ'], 'Сиреневый':['Lilac','Մանուշակագույն'], 'Оранжевый':['Orange','Նարնջագույն'], 'Алый':['Scarlet','Կարմիր'],
    'Сохранить комментарий':['Save note','Պահպանել նշումը'], 'На этот день записей нет.':['No bookings for this day.','Այս օրը գրանցումներ չկան։'], 'Записей за этот период нет.':['No bookings for this period.','Այս ժամանակահատվածում գրանցումներ չկան։'], 'Нет записей':['No bookings','Գրանցումներ չկան'],
    'Цвет комментария':['Note color','Նշման գույնը'], 'Изменить запись':['Edit booking','Փոփոխել գրանցումը'], 'Цена, ₽':['Price, ₽','Գին, ₽'], 'Отменить запись':['Cancel booking','Չեղարկել գրանցումը'], 'Отменить эту запись? Она останется в истории.':['Cancel this booking? It will remain in history.','Չեղարկե՞լ այս գրանցումը։ Այն կմնա պատմության մեջ։'],
    'Для истории нужен аккаунт клиента.':['A client account is required for history.','Պատմությունը դիտելու համար անհրաժեշտ է հաճախորդի հաշիվ։'], 'Цвет и значок показывают, что происходит с записью':['The color and icon show the booking status','Գույնը և նշանը ցույց են տալիս գրանցման կարգավիճակը'],
    'Карточки пациентов':['Client records','Հաճախորդների քարտեր'], 'История услуг, число посещений и отмен':['Service history, visits, and cancellations','Ծառայությունների պատմություն, այցեր և չեղարկումներ'], 'Посещений:':['Visits:','Այցեր՝'], 'Отмен:':['Cancelled:','Չեղարկված՝'], 'Последняя запись:':['Last booking:','Վերջին գրանցումը՝'],
    'Карточки появятся, когда клиенты запишутся через свои аккаунты.':['Client records will appear when clients book through their accounts.','Հաճախորդների քարտերը կհայտնվեն, երբ նրանք գրանցվեն իրենց հաշիվներից։'], 'Переписка с клиентами и сотрудниками':['Messages with clients and staff','Հաղորդագրություններ հաճախորդների և աշխատակիցների հետ'],
    'История услуг':['Service history','Ծառայությունների պատմություն'], 'Заметка:':['Note:','Նշում՝'], 'История пустая.':['No history yet.','Պատմությունը դեռ դատարկ է։'], 'Собеседник':['Contact','Զրուցակից'],
    'Кабинет специалиста:':['Staff workspace:','Մասնագետի աշխատասենյակ՝'], 'Мои зарплаты':['My payroll','Իմ աշխատավարձը'], 'Мои пациенты':['My clients','Իմ հաճախորդները'], 'Мой календарь':['My calendar','Իմ օրացույցը'],
    'Загружаю абонементы':['Loading packages','Փաթեթները բեռնվում են'], 'Куплен:':['Purchased:','Գնվել է՝'], 'Действует до:':['Valid until:','Գործում է մինչև՝'], 'осталось дней:':['days remaining:','մնացել է օր՝'],
    'Без срока действия':['No expiration date','Ժամկետ չունի'], 'использовано из':['used of','օգտագործված է՝'], 'Пока нет абонементов. Если организация оформит его на вас, здесь появятся срок и остаток процедур.':['No packages yet. If the organization assigns one to you, its validity and remaining procedures will appear here.','Փաթեթներ դեռ չկան։ Եթե կազմակերպությունը ձեզ համար փաթեթ ձևակերպի, այստեղ կտեսնեք դրա ժամկետը և մնացած այցերը։'],
    'Здесь сохраняется история начислений и выплат.':['Your payroll and payment history is saved here.','Այստեղ պահպանվում է հաշվարկների և վճարումների պատմությունը։'], 'Администратор пока не открыл доступ к информации о зарплате.':['The administrator has not enabled payroll access yet.','Ադմինիստրատորը դեռ չի տրամադրել աշխատավարձի տվյալների հասանելիություն։'],
    'Период':['Period','Ժամանակահատված'], 'Услуги':['Services','Ծառայություններ'], 'Фиксированная часть':['Fixed pay','Հաստատուն վճար'], 'Бонусы':['Bonuses','Բոնուսներ'], 'Итого':['Total','Ընդամենը'],
    'Выплачена':['Paid','Վճարված է'], 'Начислена':['Accrued','Հաշվարկված է'], 'Начислений пока нет. Когда администратор сохранит расчёт, он появится здесь.':['No payroll entries yet. They will appear here after the administrator saves a calculation.','Աշխատավարձի հաշվարկներ դեռ չկան։ Դրանք կհայտնվեն, երբ ադմինիստրատորը պահպանի հաշվարկը։'],
    'Расчёт зарплат':['Payroll calculation','Աշխատավարձի հաշվարկ'],
    'Сохранённые расчёты остаются в истории сотрудника, даже если удалить их из списка администратора.':['Saved calculations remain in the employee’s history even if removed from the administrator’s list.','Պահպանված հաշվարկները մնում են աշխատակցի պատմության մեջ, նույնիսկ եթե ադմինիստրատորը հեռացնի դրանք իր ցանկից։'],
    'Создать начисление':['Create payroll entry','Ստեղծել աշխատավարձի հաշվարկ'], 'С даты':['From date','Սկսած'], 'По дату':['To date','Մինչև'],
    'Рассчитать и сохранить':['Calculate and save','Հաշվել և պահպանել'],
    'Учитываются завершённые/оплаченные услуги, заданный процент и бонусы, смены по отметкам и оклад.':['Includes completed/paid services, commission and bonuses, marked shifts, and salary.','Հաշվի են առնվում ավարտված/վճարված ծառայությունները, տոկոսներն ու բոնուսները, նշված հերթափոխերը և աշխատավարձը։'],
    'Начисления и выплаты':['Payroll and payments','Հաշվարկներ և վճարումներ'], 'услуг':['services','ծառայություն'], 'смен':['shifts','հերթափոխ'], 'Отметить выплаченной':['Mark as paid','Նշել որպես վճարված'],
    'Абонементы клиентов':['Client packages','Հաճախորդների փաթեթներ'], 'Состав, срок и остаток процедур синхронизируются у администратора, клиента и специалиста.':['Package contents, validity, and remaining visits stay in sync for administrators, clients, and specialists.','Փաթեթի կազմը, ժամկետը և մնացած այցերը համաժամացվում են ադմինիստրատորի, հաճախորդի և մասնագետի համար։'],
    'Название комплекса':['Package name','Փաթեթի անվանում'], 'Стоимость абонемента, ₽':['Package price, ₽','Փաթեթի արժեքը, ₽'], 'Дата покупки':['Purchase date','Գնման ամսաթիվ'], 'Срок действия до (необязательно)':['Valid until (optional)','Գործում է մինչև (ըստ ցանկության)'],
    'Услуги, специалисты и количество процедур':['Services, specialists, and number of visits','Ծառայություններ, մասնագետներ և այցերի քանակ'], 'Количество':['Quantity','Քանակ'], '＋ Добавить услугу':['＋ Add service','＋ Ավելացնել ծառայություն'], 'Сохранить абонемент':['Save package','Պահպանել փաթեթը'],
    'Оформленные абонементы':['Created packages','Կազմված փաթեթներ'], 'Оформленных абонементов пока нет.':['No packages have been created yet.','Փաթեթներ դեռ կազմված չեն։'],
    'Редактировать':['Edit','Խմբագրել'], 'Скрыть эту запись? Исторические данные и записи клиентов сохранятся.':['Hide this service? Historical data and client bookings will be kept.','Թաքցնե՞լ այս ծառայությունը։ Պատմական տվյալներն ու հաճախորդների գրանցումները կպահպանվեն։'],
    'Сначала добавьте услугу и настройте её оплату.':['Add a service and configure its pay first.','Նախ ավելացրեք ծառայություն և կարգավորեք դրա վճարումը։'], 'Новый сотрудник с личным входом':['New staff member with individual sign-in','Նոր աշխատակից՝ անհատական մուտքով'],
    'Сотрудник сможет войти на этом экране через вкладку «Вход сотрудника».':['Staff can sign in on this screen using the “Staff sign in” tab.','Աշխատակիցը կարող է մուտք գործել այս էկրանի «Մուտք աշխատակցի համար» բաժնից։'],
    'Пароль сотрудника (от 8 символов)':['Staff password (at least 8 characters)','Աշխատակցի գաղտնաբառ (առնվազն 8 նիշ)'], 'Какие услуги выполняет специалист?':['Which services does the specialist provide?','Ի՞նչ ծառայություններ է մատուցում մասնագետը։'],
    'Клиент сможет записаться к нему только на выбранные услуги.':['Clients can book this specialist only for selected services.','Հաճախորդները կկարողանան գրանցվել այս մասնագետի մոտ միայն ընտրված ծառայությունների համար։'],
    'Оплата за услугу настраивается в прайсе отдельно. Здесь можно задать общую базу за смену/месяц и бонус за нового клиента.':['Service pay is configured separately in the price list. Set the general shift/monthly base and new-client bonus here.','Ծառայության վճարը կարգավորվում է գնացուցակում։ Այստեղ սահմանեք հերթափոխի/ամսական բազային վճարը և նոր հաճախորդի բոնուսը։'],
    'Новая услуга и оплата специалисту':['New service and specialist pay','Նոր ծառայություն և մասնագետի վճար'], 'Цена для клиента, ₽':['Client price, ₽','Հաճախորդի գին, ₽'], 'Процент исполнителю с этой услуги, %':['Specialist commission for this service, %','Մասնագետի տոկոսը այս ծառայության համար, %'],
    'Фиксированный бонус исполнителю за эту услугу, ₽':['Fixed specialist bonus for this service, ₽','Մասնագետի հաստատուն բոնուսը այս ծառայության համար, ₽'],
    'Условия сохраняются именно у этой услуги. Например, консультация — 30%, процедура — 40% и бонус 300 ₽.':['These terms are saved for this service. For example, 30% for a consultation or 40% plus a ₽300 bonus for a procedure.','Այս պայմանները պահպանվում են տվյալ ծառայության համար։ Օրինակ՝ 30% խորհրդատվության համար կամ 40% և 300 ₽ բոնուս՝ միջամտության համար։'],
    'Начисление по услугам':['Service accrual','Ծառայությունների հաշվարկ'], 'Оплата по услуге':['Service pay','Վճար ծառայության համար'], 'ЦЕНА КЛИЕНТА':['CLIENT PRICE','ՀԱՃԱԽՈՐԴԻ ԳԻՆ'], '% ИСПОЛНИТЕЛЮ':['SPECIALIST %','ՄԱՍՆԱԳԵՏԻ %'], 'БОНУС ИСПОЛНИТЕЛЮ':['SPECIALIST BONUS','ՄԱՍՆԱԳԵՏԻ ԲՈՆՈՒՍ'],
    'ВХОД':['ACCESS','ՄՈՒՏՔ'], '＋ Отметить':['＋ Mark','＋ Նշել'], 'Есть аккаунт':['Account enabled','Հաշիվը գործում է'], 'Нет аккаунта':['No account','Հաշիվ չկա'],
    'Сменить пароль':['Change password','Փոխել գաղտնաբառը'], 'Создать вход':['Create sign-in','Ստեղծել մուտք'], 'Уволить':['Remove staff','Ազատել աշխատանքից'], 'Аккаунт:':['Account:','Հաշիվ՝'], 'Демо':['Demo','Դեմո'], 'смен':['shifts','հերթափոխ'], 'необязательно':['optional','ըստ ցանկության'],
    'Журнал':['Calendar','Օրացույց'], '＋ Добавить':['＋ Add','＋ Ավելացնել'], 'рабочее пространство администратора':['administrator workspace','ադմինիստրատորի աշխատանքային տարածք'],
    'Салоны красоты и косметология':['Beauty salons and cosmetology','Գեղեցկության սրահներ և կոսմետոլոգիա'], 'Комментарий специалисту ':'Note for specialist ','необязательно)':'optional)', 'Услуги:':'Services: ',
    'услугу':['service','ծառայությունը'], 'специалистов':['specialists','մասնագետների'],
    'Выберите услугу — список специалистов покажет только тех, кто её оказывает.':['Choose a service. The specialist list will show only those who provide it.','Ընտրեք ծառայություն։ Մասնագետների ցանկում կերևան միայն այն մասնագետները, որոնք մատուցում են այն։'],
    'Оплата по абонементу (если доступен)':['Package payment (if available)','Վճարում փաթեթով (եթե հասանելի է)'], 'Оплатить отдельно':['Pay separately','Վճարել առանձին'],
    'Новая запись':['New booking','Նոր գրանցում'], 'Изменилась запись':['Booking updated','Գրանցումը թարմացվել է'], 'Новый статус:':['New status:','Նոր կարգավիճակ՝'],
    'Обновлён статус записи':['Booking status updated','Գրանցման կարգավիճակը թարմացվել է'], 'Изменилось время записи':['Booking time changed','Գրանցման ժամը փոխվել է'],
    'Изменено время записи':['Booking time changed','Գրանցման ժամը փոխվել է'], 'Запись обновлена администратором':['Booking updated by administrator','Ադմինիստրատորը թարմացրել է գրանցումը'],
    'Изменено время записи администратором':['Booking time changed by administrator','Ադմինիստրատորը փոխել է գրանցման ժամը'],
    'Новое сообщение':['New message','Նոր հաղորդագրություն'], 'Новый абонемент':['New package','Նոր փաթեթ'], 'Новый абонемент клиенту':['New package for a client','Հաճախորդի նոր փաթեթ'],
    'Абонемент аннулирован':['Package cancelled','Փաթեթը չեղարկվել է'], 'Абонемент создан':['Package created','Փաթեթը կազմվել է'], 'Абонемент изменён':['Package updated','Փաթեթը թարմացվել է'],
    'Сохранить изменения':['Save changes','Պահպանել փոփոխությունները'], 'Удалить / скрыть':['Delete / hide','Ջնջել / թաքցնել'],
    'Процент и бонус здесь — начисление исполнителю именно за эту услугу.':['Commission and bonus here are calculated for this specific service.','Այստեղ տոկոսը և բոնուսը հաշվարկվում են հենց այս ծառայության համար։'],
    'Сохранённых расчётов пока нет.':['No saved calculations yet.','Պահպանված հաշվարկներ դեռ չկան։'],
    'Скрыть начисление из списка администратора? История сотрудника сохранится.':['Hide this payroll entry from the administrator’s list? The employee’s history will be kept.','Թաքցնե՞լ այս հաշվարկը ադմինիստրատորի ցանկից։ Աշխատակցի պատմությունը կպահպանվի։'],
    'Например, курс ухода':['For example, a treatment course','Օրինակ՝ խնամքի կուրս'], 'Отменить изменение':['Discard changes','Չեղարկել փոփոխությունները'],
    'Абонемент / состав':['Package / contents','Փաթեթ / կազմ'], 'Куплен / срок':['Purchase / validity','Գնում / ժամկետ'], 'без срока':['no expiration','առանց ժամկետի'], 'остаток:':['remaining:','մնացել է՝'],
    'Нет специалистов':['No specialists','Մասնագետներ չկան'], 'Изменить абонемент':['Edit package','Խմբագրել փաթեթը'],
    'Аннулировать абонемент и скрыть его из списка администратора? Записи о нём останутся в истории клиента.':['Cancel this package and hide it from the administrator’s list? It will remain in the client’s history.','Չեղարկե՞լ այս փաթեթը և թաքցնել ադմինիստրատորի ցանկից։ Այն կմնա հաճախորդի պատմության մեջ։'],
    'Нет специалиста для этой услуги':['No specialist for this service','Այս ծառայության համար մասնագետ չկա'], 'Для этой услуги пока не назначен специалист.':['No specialist has been assigned to this service yet.','Այս ծառայությանը դեռ մասնագետ չի նշանակվել։'],
    'Проверьте клиента, название, цену, даты и услуги':['Check the client, name, price, dates, and services','Ստուգեք հաճախորդը, անվանումը, գինը, ամսաթվերը և ծառայությունները'],
    'Выберите услугу и специалиста':['Choose a service and specialist','Ընտրեք ծառայություն և մասնագետ'], 'Укажите корректную дату и время':['Enter a valid date and time','Մուտքագրեք ճիշտ ամսաթիվ և ժամ'],
    'Это время уже занято. Выберите другое':['This time is already booked. Choose another one.','Այս ժամը զբաղված է։ Ընտրեք մեկ այլ ժամ։'], 'У этого абонемента больше нет доступных посещений':['This package has no visits remaining','Այս փաթեթում այցեր չեն մնացել']
  };
  // Accept both [English, Armenian] pairs and skip any intentionally empty entry.
  const langOptions = { en: 0, hy: 1 };
  const langKey = 'gonma-language';
  let lang = localStorage.getItem(langKey) || 'ru';
  const picker = document.getElementById('language-toggle');
  const menu = document.getElementById('language-menu');
  const flag = document.getElementById('language-flag');
  const code = document.getElementById('language-code');
  const codes = {ru:'RU',en:'GB',hy:'ARM'};
  const flagClasses = {ru:'ru',en:'gb',hy:'am'};
  const originals = new WeakMap(), attrOriginals = new WeakMap(), ownWrites = new WeakMap();
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const partials = Object.entries(words).filter(([ru,v]) => Array.isArray(v) && (norm(ru).length >= 5 || ['демо','смен'].includes(norm(ru).toLocaleLowerCase('ru')))).map(([ru,v]) => [norm(ru),v]).sort((a,b) => b[0].length-a[0].length);
  const escapeRx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const translate = s => {
    if (lang === 'ru') return s;
    const clean = norm(s);
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(clean)) return new Date(clean).toLocaleString(lang === 'en' ? 'en-GB' : 'hy-AM');
    const exact = words[clean];
    if (Array.isArray(exact)) return exact[langOptions[lang]] || s;
    let out = s;
    for (const [ru,variants] of partials) {
      const target = variants[langOptions[lang]];
      if (!target || !out.toLocaleLowerCase('ru').includes(ru.toLocaleLowerCase('ru'))) continue;
      out = out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escapeRx(ru)}(?![\\p{L}\\p{N}])`, 'giu'), match => {
        if (match === match.toLocaleUpperCase('ru')) return target.toLocaleUpperCase(lang);
        if (match[0] === match[0].toLocaleUpperCase('ru')) return target[0].toLocaleUpperCase(lang) + target.slice(1);
        return target;
      });
    }
    return out;
  };
  function processText(node) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const ru = originals.get(node);
    if (!ru.trim()) return;
    const out = translate(ru);
    const lead = ru.match(/^\s*/)?.[0] || '', tail = ru.match(/\s*$/)?.[0] || '';
    const val = lead + out + tail;
    if (node.nodeValue !== val) { ownWrites.set(node,val); node.nodeValue = val; }
  }
  function processElement(el) {
    if (el.nodeType === Node.TEXT_NODE) { processText(el); return; }
    if (el.nodeType !== Node.ELEMENT_NODE) return;
    const processAttrs = node => { for (const a of ['placeholder','title','aria-label']) {
      if (!node.hasAttribute(a)) continue;
      let m = attrOriginals.get(node); if (!m) { m = {}; attrOriginals.set(node,m); }
      if (!(a in m)) m[a] = node.getAttribute(a);
      const translated = translate(m[a]);
      if (node.getAttribute(a) !== translated) node.setAttribute(a, translated);
    }};
    processAttrs(el);
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; while ((n = walker.nextNode())) { if (n.nodeType === Node.TEXT_NODE) processText(n); else processAttrs(n); }
  }
  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = lang === 'en' ? 'GONMA — one app for every service' : lang === 'hy' ? 'GONMA — մեկ հավելված՝ բոլոր ծառայությունների համար' : 'GONMA — одно приложение для всех услуг';
    if (code) code.textContent = codes[lang] || 'RU';
    if (flag) flag.className = `flag-dot ${flagClasses[lang] || 'ru'}`;
    if (picker) picker.setAttribute('aria-expanded', menu && !menu.hidden ? 'true' : 'false');
    document.querySelectorAll('[data-language]').forEach(option => option.setAttribute('aria-checked', option.dataset.language === lang ? 'true' : 'false'));
    processElement(document.body);
  }
  if (picker && menu) {
    picker.addEventListener('click', () => { menu.hidden = !menu.hidden; applyLanguage(); });
    document.querySelectorAll('[data-language]').forEach(option => option.addEventListener('click', () => {
      lang = option.dataset.language; localStorage.setItem(langKey, lang); menu.hidden = true; applyLanguage();
    }));
    document.addEventListener('click', event => { if (!event.target.closest('.language-picker') && !menu.hidden) { menu.hidden = true; applyLanguage(); } });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { menu.hidden = true; applyLanguage(); picker.focus(); } });
  }
  const observer = new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'childList') r.addedNodes.forEach(processElement);
      else if (r.type === 'characterData' && ownWrites.has(r.target) && ownWrites.get(r.target) === r.target.nodeValue) {
        ownWrites.delete(r.target);
      } else if (r.type === 'characterData' && originals.has(r.target)) {
        // Preserve newly assigned UI copy while allowing language changes on the same node.
        originals.set(r.target, r.target.nodeValue);
        processText(r.target);
      } else if (r.type === 'attributes') processElement(r.target);
    }
  });
  observer.observe(document.body, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']});
  applyLanguage();
})();
