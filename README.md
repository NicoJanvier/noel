# noel

Site statique servi sur [noel.janvier.dev](https://noel.janvier.dev) via GitHub Pages.

- `index.html` : page d'accueil
- `mathilde-et-tim/` : mini-jeu, pensé pour téléphone
- `CNAME` : domaine personnalisé
- `.github/workflows/deploy.yml` : déploiement Pages à chaque push sur `main`

Pas de build. Pour tester en local :

```bash
python3 -m http.server 8000
```
