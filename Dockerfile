# Imagen base ligera
FROM python:3.11-slim

# Directorio de trabajo
WORKDIR /app

# Copiar archivos del frontend
COPY . /app

# Exponer puerto 80
EXPOSE 80

# Servir el contenido estático con Python HTTP Server
CMD ["python", "-m", "http.server", "80"]
