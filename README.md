# Proyecto NOC

El objetivo es crear una serie de tareas usando Arquitectura Limpia con Typescript

## dev

1. Clonar el archivo .env.template a .env
2. Configurar las variables de entorno
3. Ejecutar el comando ```npm install```
4. Levantar las bases de datos con el comando

  ```docker
  docker compose up -d
  ```

5. Ejecutar el comando

  ```prisma
  npx prisma migrate dev
  ```

6. Ejecutar ```npm run dev```

## Obtener GMAIL KEY

[Google AppPasswords] (<https://myaccount.google.com/u/0/apppasswords>)
