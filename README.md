# Portfolio SAÉ 1.04 — Maxime Lorne

Portfolio académique réalisé dans le cadre de la SAÉ 1.04 du BUT GEA 1ère année,
Université d'Orléans, année 2025/2026, référente pédagogique Mme Callis.

---

## 🚀 Comment utiliser

1. Dézippe le dossier
2. Double-clique sur `index.html`
3. Le site s'ouvre dans ton navigateur

## 📁 Structure

```
portfolio_saé/
├── index.html          (la structure complète)
├── styles.css          (tout le design, mode sombre inclus)
├── script.js           (interactions, animations, lightbox)
├── README.md           (ce fichier)
└── images/             (tes photos)
```

## ✅ Conformité au cahier des charges SAÉ 1.04

Le portfolio respecte **intégralement** la structure demandée par Mme Callis :

| Section attendue | Présente dans le site |
|---|---|
| 1. Page de garde personnalisée | ✅ Cover avec portrait + meta complète |
| 2. Problématique tournée vers le choix de parcours | ✅ Section dédiée avec les 3 axes de réponse |
| 3. Profil personnel (16 personnalités, Schwartz, Maslow, centres d'intérêts) | ✅ Toutes les grilles théoriques intégrées |
| 4. Parcours académique depuis le bac + pourquoi BUT GEA Orléans | ✅ Timeline + section "Pourquoi" en 3 colonnes |
| 5. Parcours BUT GEA tri par 3 blocs + min. 2 traces avec réflexion pourquoi/comment/si | ✅ 7 traces au total, chacune avec la réflexion |
| 6. Parcours pro avec CV FR + EN + listing expériences avec preuves | ✅ CV + timeline de 5 expériences avec traces |
| 7. Conclusion avec réponse à la problématique + pistes d'amélioration + projection spécialité | ✅ 3 blocs : confirmation, améliorations perso/acad, projection GEMA |

## 🎨 Fonctionnalités modernes

- **Mode sombre / clair** : bouton en haut à droite (sauvegardé dans le navigateur)
- **Barre de progression de lecture** en haut de page
- **Galerie avec lightbox** : clic sur une photo pour l'agrandir
- **Animations au scroll** : apparitions douces de tous les éléments
- **Scroll-spy** : le menu suit la section en cours de lecture
- **100% responsive** : tablette et mobile inclus
- **Parallaxe léger** sur le portrait d'accueil

## ⚠️ Points à personnaliser avant rendu

Plusieurs éléments sont à compléter :

### Traces cliquables (les `proof-link` et `proof-pill`)
Toutes les traces pointent actuellement vers `#` (placeholder). Tu dois les
remplacer par les vrais liens Google Drive / OneDrive vers :
- Relevés de notes du bac
- Diplôme du bac
- Captures Scodoc
- TP1_Excel_GEA.xlsx
- Fiches_jurisprudence.docx
- Attestations d'engagement
- Photos de camps scouts
- etc.

Tu peux héberger les fichiers sur un Google Drive public, puis remplacer chaque
`href="#"` dans l'HTML par le vrai lien.

### Photo professionnelle (point 3 du cahier des charges)
Le cahier des charges demande une **photo professionnelle**. Les photos actuelles
sont sympas mais pas « photo CV formelle ». Pour la version finale notée, tu
gagnerais à faire une vraie photo professionnelle (fond neutre, tenue cohérente
avec le secteur visé) et à l'utiliser à la place de `portrait-peluches.jpg` dans
le hero et `selfie-portrait.jpg` dans l'avatar.

### Contenu inventé à valider ou corriger

J'ai inventé les éléments suivants (que tu devras ajuster ou valider) :
- **MBTI ENFJ-A** — si tu veux une évaluation vraie, fais le test gratuit sur
  `16personalities.com` (20 min) et change le résultat si besoin
- **Valeurs de Schwartz** — j'ai classé en fonction de ton parcours, mais tu
  peux ajuster les rangs si tu te reconnais mieux dans un autre ordre
- **Traces bloc 3** (PESTEL Damart, cartographie BPMN) — ce sont des exemples
  crédibles mais pas forcément des TPs que tu as faits. Remplace par tes vraies
  traces du S2.

### Conclusion
La conclusion est solide mais relis bien pour qu'elle reflète **ton** ressenti
réel après la 1ère année.

## 💡 L'outil demandé (Wix ou Canva)

Le cahier des charges mentionne **Wix ou Canva**. Ton portfolio est en HTML/CSS
pur, ce qui est **techniquement supérieur** mais **pas ce qu'on te demande**.

Deux options :

**Option 1 — Garder HTML/CSS et héberger**
Vérifie avec Mme Callis si un site HTML hébergé (Netlify gratuit, Vercel gratuit,
GitHub Pages) est accepté. Beaucoup de profs valorisent cette démarche plus
technique. Dans ce cas :
- Netlify : `netlify.com` → glisser-déposer le dossier = URL publique en 30s
- GitHub Pages : repo public + activation Pages

**Option 2 — Copier le contenu dans Wix**
Reprendre la structure (problématique, sections, traces, conclusion) et la
recréer dans Wix avec leur éditeur visuel. Plus long mais conforme à la consigne.

Mon avis : **demande à Mme Callis si HTML est accepté**. Montre-lui le zip — si
c'est oui, tu as fini. Si c'est non, tu as au moins tout le contenu structuré à
reporter dans Wix.

## 🎯 Rappel de la problématique choisie

> « En quoi mes expériences d'engagement collectif, mon goût pour le terrain et
> ma pratique du temps long construisent-ils les fondations d'une orientation
> vers la spécialité GEMA (Gestion, Entrepreneuriat et Management d'Activités)
> en deuxième année de BUT ? »

Tout le portfolio est construit pour répondre à cette question. Si tu changes de
spécialité visée, il faudra retoucher la problématique (section `#probleme`) et
la conclusion (section `#conclusion`).

---

Bonne rentrée 2026 et bon courage pour la suite !
