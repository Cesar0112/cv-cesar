// Repositorios públicos que se muestran en el CV, en este orden.
// El detalle de cada uno se lee en vivo desde su README.md en GitHub.
export const FEATURED_REPOS = [
  "yogurt-pro-nextjs",
  "ApiGateway_wso",
  "tecopos-test",
  "Design-Patterns-Toolkit",
  "tienda-bot",
  "nextjs-dashboard",
  "06-shopping-cart",
  "cesar-router",
  "miniapp",
  "todo-app",
] as const;

// Notas propias que acompañan al proyecto en la portada (opcional).
export const PROJECT_NOTES: Record<string, string> = {
  "yogurt-pro-nextjs":
    "App para gestionar una fábrica artesanal de yogur: proveedores, clientes, pedidos de 1,5 L, lotes de producción e indicadores económicos. Desplegada en Vercel.",
  ApiGateway_wso:
    "API Gateway en NestJS con arquitectura hexagonal: autenticación conectable (WSO2, Casdoor, local), sesiones en servidor, permisos por ruta y proxy dinámico HTTP/NATS.",
  "tecopos-test":
    "Prueba técnica backend: microservicios en Docker Compose (gateway con JWT, SSO con PostgreSQL y Prisma, banco protegido) documentados con Swagger y desplegados en Render.",
  "Design-Patterns-Toolkit":
    "Kit de patrones de diseño para generar estructuras de código sin escribirlas desde cero.",
  "tienda-bot":
    "Bot de tienda en JavaScript para automatizar la atención y los pedidos.",
  "nextjs-dashboard":
    "Panel de facturación y clientes construido con Next.js (App Router), TypeScript y PostgreSQL.",
  "06-shopping-cart":
    "Carrito de compras en JavaScript con manejo de estado y cálculo de totales.",
  "cesar-router":
    "Enrutador ligero en JavaScript hecho desde cero para entender cómo funcionan los routers.",
  miniapp: "Mini aplicación web en HTML.",
  "todo-app":
    "API de tareas hecha con NestJS y TypeScript para practicar arquitectura modular.",
};
