# tuappgym

Proyecto importado desde ZIP y preparado para subir a GitHub.

## Stack detectado
- node
- react


## Uso rápido (Node)
```bash
npm install
npm run dev   # modo desarrollo
npm run build # compilación
npm start # (si aplica)
```


## Desarrollo en GitHub Codespaces (opcional)
Este repo incluye configuración básica de **devcontainer** para abrirlo en el navegador con VS Code.

1. Abrí el repo en GitHub → **Code** → pestaña **Codespaces** → **Create codespace on main**.
2. Se instalarán dependencias automáticamente (si está configurado en postCreateCommand).


## Integración con OpenAI Codex (opcional)
Para trabajar con el agente **Codex** en este repo:

1. Instalá la CLI de Codex:
   ```bash
   npm i -g @openai/codex
   ```
2. Exportá tu API key (no subirla al repo):
   ```bash
   export OPENAI_API_KEY="sk-..."
   ```
3. Seguí el asistente `codex` para vincular el repositorio y gestionar tareas.


## Subir a GitHub
```bash
git init
git add .
git commit -m "chore: importa proyecto base"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/tuappgym.git
git push -u origin main
```
