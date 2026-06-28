# Gestion de Produits — Spring Boot + Angular

Application full-stack de gestion de produits réalisée dans le cadre du module
**Architecture des Systèmes Distribués**

## Stack technique

| Niveau | Technologie |
|---|---|
| Backend | Spring Boot 3.3 / Spring Data JPA / H2 |
| Frontend | Angular 19 (standalone) / TypeScript |
| UI | Bootstrap 5.3 / Bootstrap Icons |
| API | REST (JSON) — endpoints sous `/api/products` |

## Fonctionnalités

- Affichage de la liste des produits
- Sélection/désélection d'un produit (switch)
- Suppression d'un produit (avec confirmation modale)
- Notifications toast (feedback utilisateur)
- Interface responsive, design professionnel

## Lancement

### Backend (port 8080)

```bash
cd backend
mvn clean package -DskipTests
java -jar target/mvc-angular-1.0.0.jar
```

Console H2 : http://localhost:8080/h2-console (JDBC : `jdbc:h2:mem:productdb`)

### Frontend (port 4200)

```bash
cd frontend
npm install
npx ng serve
```

Ouvrir http://localhost:4200

## Captures d'écran

**Page d'accueil**

![Home](images/1.png)

**Liste des produits**

![Products](images/2.png)

**Suppression avec confirmation modale**

![Delete modal](images/3.png)

**Test API avec Postman**

![Postman](images/4.png)

## API REST

| Méthode | URL | Description |
|---|---|---|
| GET | `/api/products` | Liste tous les produits |
| DELETE | `/api/products/{id}` | Supprime un produit |
| PUT | `/api/products/{id}/selected?value=true/false` | Modifie l'état sélectionné |

## Structure du projet

```
backend/
  src/main/java/dev/sekousow/mvcangular/
    MvcAngularApplication.java
    model/Product.java
    repository/ProductRepository.java
    controller/ProductRestController.java
  src/main/resources/
    application.properties
    data.sql

frontend/
  src/app/
    models/product.model.ts
    services/product.service.ts
    pages/home/        → page d'accueil
    pages/products/    → liste des produits
```

## Notes

- CORS ouvert pour `http://localhost:4200`
- Base H2 réinitialisée à chaque démarrage via `data.sql`
- Architecture MVC respectée côté backend (Contrôleur → Repository → Entité)
- Composants Angular standalone (pas de NgModule)
