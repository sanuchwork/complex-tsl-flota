// Все тексты интерфейса. Новый язык = новый блок с теми же ключами (проверяет tests/check.js).
window.TSL_I18N = {
  ru: {
    app: 'рабочее приложение', home: 'Главная', lang: 'Язык', back: 'На главную',
    inFleet: 'в автопарке', inBusiness: 'на рынке', sinceYear: 'с {y} года',
    soon: 'Этот раздел появится на следующем этапе разработки.',
    loginSub: 'Вход для сотрудников', email: 'Почта', password: 'Пароль', signIn: 'Войти', forgot: 'Забыл пароль', logout: 'Выйти',
    loading: 'Загрузка…', authFail: 'Не удалось загрузить вход. Проверь интернет.', retry: 'Повторить',
    errEmpty: 'Введи почту и пароль.', errNeedEmail: 'Сначала введи почту.', errBad: 'Неверная почта или пароль.', errMany: 'Слишком много попыток. Подожди немного.', errNet: 'Нет связи с сервером.', errGeneric: 'Не удалось войти. Попробуй ещё раз.',
    resetSent: 'Если такой аккаунт есть, письмо для сброса пароля отправлено.',
    db_ok: 'База данных: подключена', db_denied: 'База данных: нет доступа', db_offline: 'База данных: нет связи',
    cars: { one: 'автомобиль', few: 'автомобиля', many: 'автомобилей', other: 'автомобиля' },
    years: { one: 'год', few: 'года', many: 'лет', other: 'года' },
    s_fleet: 'Автопарк', d_fleet: 'Машины, сроки, статусы',
    s_drivers: 'Водители', d_drivers: 'Имена и телефоны',
    s_protocols: 'Протоколы', d_protocols: 'Чек-лист приёмки и сдачи авто',
    s_parts: 'Запчасти', d_parts: 'Проверенные запчасти и контакты агентов',
    s_services: 'Автосервисы', d_services: 'Сервисы в Польше и за границей'
  },
  pl: {
    app: 'aplikacja robocza', home: 'Start', lang: 'Język', back: 'Wróć na start',
    inFleet: 'we flocie', inBusiness: 'na rynku', sinceYear: 'od {y} roku',
    soon: 'Ten dział pojawi się na kolejnym etapie prac.',
    loginSub: 'Logowanie dla pracowników', email: 'E-mail', password: 'Hasło', signIn: 'Zaloguj', forgot: 'Nie pamiętam hasła', logout: 'Wyloguj',
    loading: 'Ładowanie…', authFail: 'Nie udało się załadować logowania. Sprawdź internet.', retry: 'Spróbuj ponownie',
    errEmpty: 'Wpisz e-mail i hasło.', errNeedEmail: 'Najpierw wpisz e-mail.', errBad: 'Nieprawidłowy e-mail lub hasło.', errMany: 'Zbyt wiele prób. Odczekaj chwilę.', errNet: 'Brak połączenia z serwerem.', errGeneric: 'Nie udało się zalogować. Spróbuj ponownie.',
    resetSent: 'Jeśli takie konto istnieje, wysłaliśmy e-mail do zmiany hasła.',
    db_ok: 'Baza danych: połączona', db_denied: 'Baza danych: brak dostępu', db_offline: 'Baza danych: brak połączenia',
    cars: { one: 'pojazd', few: 'pojazdy', many: 'pojazdów', other: 'pojazdu' },
    years: { one: 'rok', few: 'lata', many: 'lat', other: 'roku' },
    s_fleet: 'Flota', d_fleet: 'Pojazdy, terminy, statusy',
    s_drivers: 'Kierowcy', d_drivers: 'Imiona i telefony',
    s_protocols: 'Protokoły', d_protocols: 'Lista kontrolna odbioru i zdania auta',
    s_parts: 'Części', d_parts: 'Sprawdzone części i kontakty handlowców',
    s_services: 'Serwisy', d_services: 'Serwisy w Polsce i za granicą'
  },
  en: {
    app: 'internal app', home: 'Home', lang: 'Language', back: 'Back to home',
    inFleet: 'in the fleet', inBusiness: 'in business', sinceYear: 'since {y}',
    soon: 'This section will arrive in the next development stage.',
    loginSub: 'Staff sign-in', email: 'Email', password: 'Password', signIn: 'Sign in', forgot: 'Forgot password', logout: 'Sign out',
    loading: 'Loading…', authFail: 'Could not load sign-in. Check your internet.', retry: 'Try again',
    errEmpty: 'Enter your email and password.', errNeedEmail: 'Enter your email first.', errBad: 'Wrong email or password.', errMany: 'Too many attempts. Please wait a moment.', errNet: 'No connection to the server.', errGeneric: 'Sign-in failed. Please try again.',
    resetSent: 'If that account exists, a password reset email has been sent.',
    db_ok: 'Database: connected', db_denied: 'Database: no access', db_offline: 'Database: offline',
    cars: { one: 'vehicle', other: 'vehicles' },
    years: { one: 'year', other: 'years' },
    s_fleet: 'Fleet', d_fleet: 'Vehicles, deadlines, status',
    s_drivers: 'Drivers', d_drivers: 'Names and phone numbers',
    s_protocols: 'Protocols', d_protocols: 'Car handover and return checklist',
    s_parts: 'Parts', d_parts: 'Trusted parts and sales contacts',
    s_services: 'Auto services', d_services: 'Workshops in Poland and abroad'
  }
};
