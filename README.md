# Lab 5 — JSON обробка на Node.js

## Завдання 5.1 JSON Echo (json_echo.js)
Повертає той самий JSON, який отримав.

# Запуск
node json_echo.js 3000

# Перевірка
eu-node-basics verify 6 json_echo.js

# Тест вручну
curl -X POST http://localhost:3000/json-echo -H "Content-Type: application/json" -d "{\"message\":\"Hello\"}"

## Завдання 5/2 Об'єкт (json_object.js)
Приймає `name` та `age`, повертає привітання та чи є людина дорослою.

# Запуск
node json_object.js 3000

# Перевірка
eu-node-basics verify 7 json_object.js

# Тест вручну
curl -X POST http://localhost:3000/json-object -H "Content-Type: application/json" -d "{\"name\":\"Anatolii\",\"age\":30}"

## Завдання 5.3 Масив чисел (json_array.js)
Приймає масив `numbers`, повертає `count`, `sum`, `average`.

# Запуск
node json_array.js 3000

# Перевірка
eu-node-basics verify 8 json_array.js

# Тест вручну
curl -X POST http://localhost:3000/json-array -H "Content-Type: application/json" -d "{\"numbers\":[1,2,3,4]}"

## Завдання 5.4 Калькулятор (json_calc.js)
Приймає `a`, `b` та `operation` (`add`, `subtract`, `multiply`, `divide`), повертає `result`.

# Запуск
node json_calc.js 3000

# Перевірка
eu-node-basics verify 9 json_calc.js

# Тест вручну
curl -X POST http://localhost:3000/json-calc -H "Content-Type: application/json" -d "{\"a\":10,\"b\":5,\"operation\":\"multiply\"}"

## Завдання 5.5 Вкладений об'єкт (`json_nested.js`)
Приймає об'єкт `user` з полями `name` та `roles`, повертає `name`, `roleCount`, `isAdmin`.

# Запуск
node json_nested.js 3000

# Перевірка
eu-node-basics verify 10 json_nested.js

# Тест вручну
curl -X POST http://localhost:3000/json-nested -H "Content-Type: application/json" -d "{\"user\":{\"name\":\"John\",\"roles\":[\"admin\",\"editor\"]}}"
