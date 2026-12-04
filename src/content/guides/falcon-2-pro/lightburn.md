---
title: Работа в приложении LightBurn
device: falcon-2-pro
category: Лазер
level: Новичок
duration: 20 мин
order: 1
summary: Подключение Falcon 2 Pro к LightBurn по USB, разбор рабочего поля, настройка слоёв, тест материала и предпросмотр перед запуском.
tags:
  - LightBurn
  - подключение
  - слои
  - Material Test
  - тест материала
  - Preview
  - Frame
requirements:
  tools:
    - Компьютер с установленной программой LightBurn
    - USB-кабель, подключённый от компьютера к Falcon 2 Pro
  materials:
    - Макет для гравировки или резки (.svg, .dxf, .png)
    - Обрезок материала для подбора параметров (по необходимости)
safety:
  - Никогда не используйте и не тестируйте ПВХ, винил и неизвестные пластики — при нагреве лазером выделяется токсичный хлор, опасный для здоровья и оптики.
  - Не задавайте чрезмерно низкую скорость при 100% мощности на дереве и картоне — перед реальной резкой проверяйте макет через Preview и подбирайте параметры через Material Test.
steps:
  - title: Подключите станок и проверьте статус «Ready»
    text: Включите Falcon 2 Pro и подключите его к компьютеру по USB. В правой нижней панели «Laser» выберите профиль станка и нужный COM-порт — статус должен стать «Ready» (Готов). При необходимости нажмите «Re-scan» и проверьте кнопку «Home».
    photo: /photos/falcon-2-pro/lightburn/step-01.jpg
    photoPrompt: Правая панель Laser в LightBurn со статусом Ready, кнопками Home, Frame и выбором устройства
  - title: Изучите рабочее поле и импортируйте макет
    text: В центре отображается рабочее поле с координатной сеткой в миллиметрах, слева — инструменты рисования, справа вверху — панель слоёв «Cuts / Layers». Перетащите макет (.svg, .dxf, .png) на сетку и задайте нужный размер.
    photo: /photos/falcon-2-pro/lightburn/step-02.jpg
    photoPrompt: Общий интерфейс LightBurn с рабочим полем, левой панелью инструментов и правой панелью Cuts / Layers и Laser
  - title: Настройте режим слоя (Fill / Line), скорость и мощность
    text: "В окне «Cuts / Layers» выберите режим «Fill» (заливка для гравировки) или «Line» (контур для резки) и задайте скорость и мощность. В панели «Laser» установите «Start From: Absolute Coords», чтобы позиция на экране точно совпадала со столом."
    photo: /photos/falcon-2-pro/lightburn/step-03.jpg
    photoPrompt: Панель Cuts / Layers с настроенным режимом Fill/Line, скоростью, мощностью и режимом Absolute Coords
    annotations:
      - type: box
        x: 64
        y: 16
        w: 32
        h: 28
        label: Режим слоя и параметры
        color: accent
  - title: Откройте генератор теста материала (Laser Tools → Material Test)
    text: Если вы впервые работаете с новым материалом, подберите точные параметры сеткой тестов — откройте в верхнем меню LightBurn «Laser Tools → Material Test».
    photo: /photos/falcon-2-pro/lightburn/step-04.jpg
    photoPrompt: Верхнее меню LightBurn с выделенным пунктом Laser Tools → Material Test
    annotations:
      - type: arrow
        from: [26, 22]
        to: [19, 4.5]
        label: Laser Tools → Material Test
        color: accent
  - title: Задайте диапазон скорости и мощности в Material Test
    text: Укажите размер сетки (Count, например 5×5 или 10×10), диапазон скорости (Speed) и мощности (Power). Включите «Enable Text», чтобы на образце выжглись подписи осей, а режим Line или Fill задайте через «Edit Material Setting».
    photo: /photos/falcon-2-pro/lightburn/step-05.jpg
    photoPrompt: Окно настроек Material Test Generator в LightBurn с параметрами строк, столбцов и кнопками Preview / Frame / Start
  - title: Проверьте макет и время в окне «Preview»
    text: Нажмите кнопку «Preview» (иконка монитора на верхней панели или в окне Material Test), чтобы заранее увидеть траекторию луча, переходы и расчётное время работы до прожига.
    photo: /photos/falcon-2-pro/lightburn/step-06.jpg
    photoPrompt: Окно Preview в LightBurn с визуализацией траектории проходов, сетки и расчётным временем выполнения
  - title: Выполните обход контура (Frame) и нажмите «Start»
    text: После укладки и фокусировки материала нажмите «Frame» в LightBurn, чтобы убедиться, что рисунок полностью помещается на заготовке. Плотно закройте защитную крышку станка и нажмите «Start».
    photo: /photos/falcon-2-pro/lightburn/step-07.jpg
    photoPrompt: Нажатие кнопки Frame / Start в панели Laser в LightBurn при готовом макете
commonMistakes:
  - mistake: Неверный режим координат «Start From» (например, Current Position вместо Absolute Coords)
    fix: Для предсказуемого позиционирования используйте «Absolute Coords» — где макет расположен на сетке LightBurn, там станок и начнёт работу.
  - mistake: Попытка резки на слишком низкой скорости при максимальной мощности без теста материала
    fix: Всегда прогоняйте быструю сетку Material Test на обрезке материала — это экономит заготовки и исключает риск возгорания.
troubleshooting:
  - problem: LightBurn не видит Falcon 2 Pro в списке портов
    solution: Проверьте, что станок включён, ключ безопасности в положении ON, красная кнопка E-Stop отжата, а USB-кабель вставлен в рабочий порт ПК-подключения (нажмите «Re-scan» или установите драйвер CH340).
  - problem: Рисунок гравируется зеркально или перевёрнутым
    solution: Откройте «Device Settings» (иконка гаечного ключа) и установите Origin в левый нижний угол рабочего поля.
---
