# QA Automation Challenge - Playwright + Cucumber

## Instalación
npm install
npm init playwright@latest
npm install -D @cucumber/cucumber

#Permite ejecutar archivos .ts directamente,Sin necesidad de compilar a JS primero
npm install -D ts-node

## Ejecución
npm test
#Ejecutar todo
npm test
npm run report

## Reporte html
#instalar
npm install --save-dev @cucumber/cucumber
#ejecutar
npm install --save-dev @cucumber/html-formatter


## Decisiones técnicas
- Playwright por su auto-waiting y estabilidad
- Cucumber para BDD y legibilidad de escenarios
- POM para separar lógica de UI
- Hooks para control de lifecycle del navegador

## Posibles mejoras
- Implementar test data builders
- Agregar reporter HTML
- Paralelización
- Manejo de ambientes (dev/qa/prod)
