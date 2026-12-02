# Mettre le site en ligne gratuitement (GitHub Pages)

Le site est 100 % statique : GitHub le construit et le publie tout seul à chaque modification.

## 1. Créer le compte et le dépôt
1. Crée un compte sur https://github.com. Choisis un nom neutre, par exemple `elh-conduite` : il apparaît dans l'adresse.
2. Crée un dépôt (**New repository**) nommé **`elh-conduite.github.io`** (remplace `elh-conduite` par le nom de ton compte), en **Public**.
   → Le site sera à l'adresse `https://elh-conduite.github.io`, sans sous-dossier.
   (Avec un autre nom de dépôt, ça marche aussi, mais l'adresse devient `https://compte.github.io/nom-du-depot`.)

## 2. Envoyer les fichiers
1. Dans le dépôt : **Add file → Upload files**.
2. Glisse tout le contenu du dossier du projet (`src`, `public`, `package.json`, `next.config.mjs`, etc.), **y compris le dossier caché `.github`**.
   Sur Mac, les dossiers cachés s'affichent avec Cmd + Maj + . dans le Finder.
3. Clique sur **Commit changes**.

## 3. Activer GitHub Pages
1. **Settings → Pages**.
2. Dans **Source**, choisis **GitHub Actions**.
3. Va dans l'onglet **Actions** : la publication « Publier le site » tourne (2 à 3 minutes). Coche verte = site en ligne.
   Si elle ne s'est pas lancée : clique sur « Publier le site » puis **Run workflow**.

En cas de croix rouge : ouvre l'étape en erreur, copie le message et envoie-le pour correction.

## 4. Plus tard : le nom de domaine de l'auto-école
Settings → Pages → **Custom domain** (ex. `elh-conduite.fr`), puis suivre les réglages DNS indiqués par GitHub chez le registraire du domaine.
Penser ensuite à mettre à jour les mentions légales (hébergeur : GitHub Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, USA).
