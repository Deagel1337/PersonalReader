# Basis-Image
FROM node:20 AS build

# Arbeitsverzeichnis erstellen
WORKDIR /app

# Abhängigkeiten installieren
COPY package*.json ./
RUN npm install

# Anwendung kopieren und bauen
COPY . .
RUN npx ng build --configuration=production

# Produktions-Image
FROM nginx:alpine

# Konfiguration für Nginx
COPY --from=build /app/dist/personal-reader /usr/share/nginx/html

# Nginx-Konfiguration anpassen, um die mongodb_url zu übergeben
COPY ./nginx/nginx.conf /etc/nginx/nginx.conf

# Port exponieren
EXPOSE 80

# Nginx starten
CMD ["nginx", "-g", "daemon off;"]
