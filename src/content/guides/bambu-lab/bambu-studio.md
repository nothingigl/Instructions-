---
title: Работа в Bambu Studio
device: bambu-lab
category: Печать
level: Новичок
duration: 15 мин
order: 2
summary: Первая настройка Bambu Studio, разбор интерфейса, загрузка 3D-модели, выбор параметров и нарезка (Slice).
tags:
  - Bambu Studio
  - интерфейс
  - слайсер
  - Slice
  - 3D-модель
video:
  url: https://www.youtube.com/watch?v=nIVqTIH4GKg
  label: Разбор интерфейса и настроек Bambu Studio
  duration: "~13 мин"
requirements:
  tools:
    - Компьютер или ноутбук с установленной программой Bambu Studio
  materials:
    - Файл 3D-модели в формате .stl или .3mf
safety:
  - Перед нарезкой всегда проверяйте, что в Bambu Studio выбраны верный принтер, диаметр сопла (обычно 0.4 мм) и тип печатной пластины — несоответствие может привести к повреждению пластины или браку.
  - Выбирайте профиль филамента строго под заправленный материал, чтобы сопло и стол нагревались до правильной температуры.
steps:
  - title: Выберите регион при первом запуске
    text: При первом открытии Bambu Studio запустится мастер настройки (Setup Wizard). Выберите нужный регион (например, Europe или Asia-Pacific) и нажмите «Next».
    photo: /photos/bambu-lab/bambu-studio/step-01.jpg
    photoPrompt: Окно Setup Wizard в Bambu Studio с выбором региона входа
  - title: Подтвердите настройки статистики
    text: На следующем шаге мастера настройки ознакомьтесь с уведомлением об анонимной диагностике и нажмите «Next» для продолжения.
    photo: /photos/bambu-lab/bambu-studio/step-02.jpg
    photoPrompt: Окно Setup Wizard с настройкой отправки анонимной статистики и кнопкой Next
  - title: Выберите принтер и диаметр сопла
    text: В разделе «Printer Selection» отметьте модель вашего принтера и установленный диаметр сопла (по умолчанию 0.4mm nozzle), затем нажмите «Next».
    photo: /photos/bambu-lab/bambu-studio/step-03.jpg
    photoPrompt: Окно выбора принтера и диаметра сопла в мастере настройки Bambu Studio
  - title: Отметьте нужные типы филамента
    text: В окне «Filament Selection» оставьте отмеченными материалы, которыми будете печатать (PLA, PETG и т.д.), и нажмите «Finish», чтобы завершить первичную настройку.
    photo: /photos/bambu-lab/bambu-studio/step-04.jpg
    photoPrompt: Окно выбора доступных профилей филамента и кнопка Finish в Bambu Studio
  - title: Войдите в аккаунт или создайте новый проект
    text: На стартовом экране можно войти через «Login/Register» для отправки печати по сети или сразу нажать «New project» / «Open project» (вход в аккаунт не обязателен, если печатаете через флешку).
    photo: /photos/bambu-lab/bambu-studio/step-05.jpg
    photoPrompt: Стартовый экран Bambu Studio с кнопками Login/Register, New project и Open project
  - title: Изучите рабочую область «Prepare»
    text: Вверху находятся вкладки «Prepare», «Preview» и «Device». Слева — настройки принтера, пластины (Bed type), филамента и качества печати (Process). По центру — виртуальный печатный стол.
    photo: /photos/bambu-lab/bambu-studio/step-06.jpg
    photoPrompt: Главное окно Prepare в Bambu Studio с левой панелью настроек и пустым виртуальным столом
    annotations:
      - type: box
        x: 1
        y: 14
        w: 23
        h: 25
        label: Принтер и филамент
        color: warning
  - title: Импортируйте модель и проверьте 5 пунктов перед нарезкой
    text: "Перетащите файл .stl или .3mf на стол и проверьте пять параметров: 1) принтер и сопло, 2) тип пластины (Bed type), 3) филамент, 4) профиль слоя (например, 0.20mm Standard), затем нажмите 5) «Slice»."
    photo: /photos/bambu-lab/bambu-studio/step-07.jpg
    photoPrompt: Скриншот Bambu Studio с моделью на столе и пронумерованными пунктами 1–5 до кнопки Slice
  - title: Проверьте превью слоёв и время печати
    text: После нарезки откроется вкладка «Preview» со сводкой времени и расхода пластика. Осмотрите слои модели ползунками и выберите «Print» (по сети) или «Export Sliced File» (для записи на флешку).
    photo: /photos/bambu-lab/bambu-studio/step-08.jpg
    photoPrompt: Вкладка Preview в Bambu Studio с нарезанной моделью, расчётом времени и меню Print / Export Sliced File
commonMistakes:
  - mistake: Выбран неверный тип пластины (Bed type) в левой панели
    fix: Всегда сверяйте Bed type в Bambu Studio с реально установленной пластиной (например, Textured PEI Plate) — от этого зависит температура стола и прилипание первого слоя.
  - mistake: Деталь висит над столом или нависания без поддержек
    fix: После импорта используйте инструмент «Lay on face» или «Auto-orient» на верхней панели и при необходимости включите «Support» для нависающих элементов.
troubleshooting:
  - problem: Принтер не появляется на вкладке Device
    solution: Проверьте, что ноутбук и принтер подключены к одной сети Wi-Fi и на обоих устройствах выполнен вход в один аккаунт Bambu Lab (или включён режим LAN Only).
  - problem: После нарезки модель выглядит пустой или не пропечатываются тонкие стенки
    solution: Уменьшите высоту слоя или включите генератор стенок Arachne в разделе Quality → Wall generator.
---
