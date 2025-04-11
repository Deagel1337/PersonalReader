# PersonalReader

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.0.2.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Configure Production Backend Connection

Create a production file for the environment in `src/environments/environment.prod.ts` and add the following code:

```typescript
// Production environment configuration
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-url.com/api'
};
```

```typescript
// Development environment configuration
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
}
```

## Registering a new user

Registering a new user is done by sending a POST request to the `/api/users/add` endpoint with the following JSON body:

```json
{
  "username": "your_username",
  "email": "your_email",
  "password": "your_password"
}
```
