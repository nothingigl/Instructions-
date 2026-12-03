---
title: Калибровка принтера
device: bambu-lab
category: Обслуживание
level: Средний
duration: 25 мин
order: 3
summary: Встроенная автокалибровка механики (вибрации и стол), а также настройка Flow Dynamics и Flow Rate в Bambu Studio.
tags:
  - калибровка
  - Flow Dynamics
  - Flow Rate
  - Bambu Studio
  - качество печати
requirements:
  tools:
    - Компьютер с Bambu Studio
    - Хорошее освещение или фонарик для осмотра тестовых пластин
  materials:
    - Чистая печатная пластина PEI
    - Сухой филамент, под который выполняется калибровка
safety:
  - Установите принтер на устойчивую ровную поверхность — при тесте вибраций стол и корпус сильно вибрируют.
  - Не кладите посторонние предметы внутрь камеры принтера во время калибровки.
steps:
  - title: Освободите и очистите печатный стол
    text: Уберите все детали и обрезки пластика со стола, проверьте чистоту сопла. Пластина должна лежать ровно на магнитном основании.
    photo: /photos/bambu-lab/calibration/step-01.jpg
    photoPrompt: Пустой чистый стол принтера Bambu Lab, готовый к калибровке
  - title: Запустите автокалибровку на принтере
    text: Откройте «Настройки → Калибровка» на экране принтера, отметьте «Vibration», «Bed Leveling» и «Motor Noise» и нажмите «Start». Процедура займёт около 10 минут.
    photo: /photos/bambu-lab/calibration/step-02.jpg
    photoPrompt: Экран принтера с выбранными пунктами автокалибровки и кнопкой Start
    annotations:
      - type: box
        x: 14
        y: 22
        w: 72
        h: 48
        label: Отметьте все пункты
        color: accent
  - title: Откройте вкладку Calibration в Bambu Studio
    text: Перейдите на вкладку «Calibration» в верхнем меню Bambu Studio. Выберите пункт «Flow Dynamics» для настройки давления в сопле (K-factor).
    photo: /photos/bambu-lab/calibration/step-03.jpg
    photoPrompt: Скриншот вкладки Calibration в Bambu Studio с выбранным Flow Dynamics
    annotations:
      - type: arrow
        from: [35, 22]
        to: [46, 10]
        label: Calibration
        color: warning
  - title: Напечатайте тест Flow Dynamics (Pattern)
    text: Запустите «Manual Calibration → Pattern» для нужного филамента. Принтер напечатает набор линий с разными значениями K.
    photo: /photos/bambu-lab/calibration/step-04.jpg
    photoPrompt: Напечатанный тест Flow Dynamics с подписанными линиями значений K на столе
  - title: Выберите самую ровную линию и сохраните K
    text: Найдите линию с наиболее чёткими углами без утолщений и разрывов. Введите её значение K в Bambu Studio и сохраните.
    photo: /photos/bambu-lab/calibration/step-05.jpg
    photoPrompt: Крупный план тестовых линий K-factor под углом света, где виден лучший образец
  - title: Выполните калибровку потока (Flow Rate)
    text: Перейдите в «Flow Rate → Pass 1» и напечатайте тестовые прямоугольники. Оцените гладкость верхней поверхности пальцем и на свет.
    photo: /photos/bambu-lab/calibration/step-06.jpg
    photoPrompt: Напечатанные квадраты Flow Rate Pass 1 на печатной пластине
  - title: Сохраните калиброванный профиль филамента
    text: Выберите самый гладкий квадрат без борозд и щелей, при желании пройдите «Pass 2» и сохраните новый профиль филамента с понятным названием.
    photo: /photos/bambu-lab/calibration/step-07.jpg
    photoPrompt: Скриншот окна сохранения профиля филамента с итоговым Flow Ratio в Bambu Studio
commonMistakes:
  - mistake: Калибровка на сыром филаменте
    fix: Влага вызывает пузырьки и неровный поток — сначала просушите катушку, иначе значения будут неверными.
  - mistake: Перестановка принтера на другой стол без повторного теста вибраций
    fix: После каждого перемещения принтера запускайте Vibration Calibration заново.
troubleshooting:
  - problem: Все квадраты Flow Rate выглядят шероховатыми
    solution: Проверьте, не завышена ли температура сопла и не забито ли оно частично; при необходимости выполните чистку сопла.
  - problem: Разница между линиями Flow Dynamics почти незаметна
    solution: Осмотрите образец под косым светом фонарика — утолщения и провалы в углах сразу станут отчётливыми.
---
