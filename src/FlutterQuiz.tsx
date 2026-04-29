import React, { useState } from 'react';

// --- Types ---
interface QuizItem {
  id: number;
  category: string;
  q: string;
  options: string[];
  a: string;
  hint: string;
}

// --- FULL DATASET: 50 Questions including Teacher's Test & 5-Hour Course ---
const quizData: QuizItem[] = [
  // SECTION 1: THE TEACHER'S TOPICS (Questions 1-30 based on your specific test)
  { id: 1, category: "Teacher's Test", q: "Comment créer un menu latéral escamotable dans un Scaffold ?", options: ["Propriété sidebar", "Propriété drawer", "Widget Stack", "Propriété bottomNavigationBar"], a: "Propriété drawer", hint: "Le 'Drawer' est le composant standard pour les menus de navigation latérale." },
  { id: 2, category: "Teacher's Test", q: "Quel composant structure visuellement une page (AppBar, Body, FloatingButton) ?", options: ["MaterialApp", "Container", "Scaffold", "Body"], a: "Scaffold", hint: "C'est la structure de base (le squelette) de chaque page." },
  { id: 3, category: "Teacher's Test", q: "Comment Flutter gère-t-il les opérations asynchrones ?", options: ["Via des Threads", "Via des Futures (async/await)", "Callbacks uniquement", "Pas supporté nativement"], a: "Via des Futures (async/await)", hint: "Dart utilise l'Event Loop avec des Futures pour ne pas bloquer l'UI." },
  { id: 4, category: "Teacher's Test", q: "Comment appliquer une police spécifique à un widget Text ?", options: ["Propriété font", "Propriété style avec TextStyle", "Propriété theme", "Propriété css"], a: "Propriété style avec TextStyle", hint: "On utilise toujours TextStyle pour la couleur, la taille et la police." },
  { id: 5, category: "Teacher's Test", q: "Quelle méthode déclenche la reconstruction d'un StatefulWidget ?", options: ["update()", "refresh()", "setState()", "rebuild()"], a: "setState()", hint: "C'est l'unique façon officielle de notifier Flutter qu'il doit redessiner l'écran." },
  { id: 6, category: "Teacher's Test", q: "Quel widget empile des éléments (ex: texte sur une image) ?", options: ["Overlay", "Stack", "ZIndex", "Layer"], a: "Stack", hint: "Comme une pile d'assiettes, le dernier élément ajouté est au-dessus." },
  { id: 7, category: "Teacher's Test", q: "Quel widget permet d'ajouter marges, padding et décorations (couleurs/bordures) ?", options: ["SizedBox", "Padding", "Container", "DecoratedBox"], a: "Container", hint: "C'est le 'couteau suisse' qui combine padding, margin et decoration." },
  { id: 8, category: "Teacher's Test", q: "Différence entre Column et Row ?", options: ["Column horizontal, Row vertical", "Column vertical, Row horizontal", "Column = 1 enfant seul", "Row = texte uniquement"], a: "Column vertical, Row horizontal", hint: "Vertical = Column (Axe Y). Horizontal = Row (Axe X)." },
  { id: 9, category: "Teacher's Test", q: "Quel widget obtient les dimensions du PARENT pour le Responsive ?", options: ["MediaQuery", "LayoutBuilder", "SizeObserver", "ConstraintBox"], a: "LayoutBuilder", hint: "LayoutBuilder écoute les contraintes du parent, pas de l'écran entier." },
  { id: 10, category: "Teacher's Test", q: "Quelle classe accède à la taille de l'écran et l'orientation globale ?", options: ["SystemInfo", "ScreenSize", "MediaQuery", "DeviceData"], a: "MediaQuery", hint: "MediaQuery.of(context).size donne les infos de la fenêtre globale." },
  { id: 11, category: "Teacher's Test", q: "Quel widget est idéal pour les données asynchrones ?", options: ["StreamBuilder", "FutureBuilder", "WaitBuilder", "AsyncLoader"], a: "FutureBuilder", hint: "Il permet de gérer les états 'En cours', 'Terminé' et 'Erreur'." },
  { id: 12, category: "Teacher's Test", q: "Comment rendre un widget cliquable sans propriété onTap native ?", options: ["Clickable", "GestureDetector (ou InkWell)", "ButtonWrapper", "TouchAction"], a: "GestureDetector (ou InkWell)", hint: "InkWell ajoute un effet visuel (ripple), GestureDetector est plus simple." },
  { id: 13, category: "Teacher's Test", q: "Obligation après ajout d'une image physique ?", options: ["Redémarrer le PC", "Déclarer dans pubspec.yaml (section assets)", "Convertir en .dart", "flutter update"], a: "Déclarer dans pubspec.yaml (section assets)", hint: "Flutter ne scanne pas automatiquement vos dossiers d'images." },
  { id: 14, category: "Teacher's Test", q: "Propriété de Column qui contrôle l'alignement vertical ?", options: ["crossAxisAlignment", "verticalDirection", "mainAxisAlignment", "alignItems"], a: "mainAxisAlignment", hint: "L'axe principal d'une Colonne est vertical." },
  { id: 15, category: "Teacher's Test", q: "Nom des animations vectorielles légères via package ?", options: ["GifAnimations", "Lottie", "Flash", "VectorMotion"], a: "Lottie", hint: "Basé sur des fichiers JSON créés avec After Effects." },
  { id: 16, category: "Teacher's Test", q: "Utilité du mot-clé 'const' devant un constructeur ?", options: ["Invisible", "Améliore les perfs (pas de reconstruction)", "Modifie à l'exécution", "Obligatoire partout"], a: "Améliore les perfs (pas de reconstruction)", hint: "Optimise le rendu en gardant le widget en mémoire." },
  { id: 17, category: "Teacher's Test", q: "Méthode efficace pour générer une palette cohérente (Flutter 3+) ?", options: ["Color.fromARGB", "ColorScheme.fromSeed", "ThemeData.palette", "Colors.generate"], a: "ColorScheme.fromSeed", hint: "Crée tout un thème à partir d'une seule couleur racine." },
  { id: 18, category: "Teacher's Test", q: "Commande terminal pour initialiser un projet ?", options: ["flutter start", "flutter create", "flutter new", "dart create"], a: "flutter create", hint: "Crée toute l'arborescence /android, /ios, /lib, etc." },
  { id: 19, category: "Teacher's Test", q: "Charger une image locale 'images/bg.png' ?", options: ["Image.network", "Image.file", "Image.asset", "Image.load"], a: "Image.asset", hint: "C'est la méthode standard pour les images packagées." },
  { id: 20, category: "Teacher's Test", q: "Package pour requêtes HTTP (GET/POST) ?", options: ["flutter_web", "http", "dio_connect", "api_request"], a: "http", hint: "C'est le package officiel recommandé par l'équipe Dart." },
  { id: 21, category: "Teacher's Test", q: "Widget pour liste performante (Lazy Loading) ?", options: ["SingleChildScrollView", "Column", "ListView.builder", "ScrollWrapper"], a: "ListView.builder", hint: "Le 'builder' génère les éléments seulement quand ils apparaissent." },
  { id: 22, category: "Teacher's Test", q: "Package pour stocker de petites données persistantes ?", options: ["firebase_database", "shared_preferences", "local_storage", "flutter_cache"], a: "shared_preferences", hint: "Utilise NSUserDefaults (iOS) et SharedPreferences (Android)." },
  { id: 23, category: "Teacher's Test", q: "Propriété pour ajuster le remplissage d'une Image ?", options: ["boxFit", "fit (BoxFit)", "scale", "sizePolicy"], a: "fit (BoxFit)", hint: "Ex: BoxFit.cover permet de remplir tout l'espace." },
  { id: 24, category: "Teacher's Test", q: "Widget si l'interface change dynamiquement ?", options: ["StatelessWidget", "FixedWidget", "StatefulWidget", "DynamicWidget"], a: "StatefulWidget", hint: "Il contient un objet 'State' mutable." },
  { id: 25, category: "Teacher's Test", q: "Widget bouton circulaire flottant ?", options: ["RoundButton", "FloatingActionButton", "ElevatedButton", "ActionButton"], a: "FloatingActionButton", hint: "Généralement abrégé 'FAB' par les développeurs." },
  { id: 26, category: "Teacher's Test", q: "Répertoire du point d'entrée (main.dart) ?", options: ["/android", "/assets", "/lib", "/test"], a: "/lib", hint: "C'est là que réside 100% de votre code Dart." },
  { id: 27, category: "Teacher's Test", q: "Fonction systématique appelée au démarrage ?", options: ["startApp()", "initFlutter()", "runApp()", "build()"], a: "runApp()", hint: "Elle prend votre widget racine et le 'gonfle'." },
  { id: 28, category: "Teacher's Test", q: "Rôle du fichier pubspec.yaml ?", options: ["Icône uniquement", "Dépendances, versions et assets", "Logique métier", "Compiler le code"], a: "Dépendances, versions et assets", hint: "C'est le fichier de configuration central du projet." },
  { id: 29, category: "Teacher's Test", q: "Éviter que le contenu soit masqué par l'encoche (notch) ?", options: ["Padding", "SafeArea", "Margin", "NotchGuard"], a: "SafeArea", hint: "Ajoute automatiquement du padding en haut et en bas." },
  { id: 30, category: "Teacher's Test", q: "Espacement fixe entre deux éléments dans une colonne ?", options: ["Spacer", "Expanded", "SizedBox", "Margin"], a: "SizedBox", hint: "Plus léger qu'un Container pour de simples espaces." },

  // SECTION 2: ADDITIONAL CORE CONCEPTS (Questions 31-50 from the 5-hour video)
  { id: 31, category: "Advanced", q: "Que signifie 'Hot Reload' ?", options: ["Compiler l'app à zéro", "Mettre à jour le code sans perdre l'état de l'app", "Supprimer les assets", "Changer le langage"], a: "Mettre à jour le code sans perdre l'état de l'app", hint: "C'est l'outil n°1 de productivité sous Flutter." },
  { id: 32, category: "Advanced", q: "Quel widget permet d'étendre un enfant pour remplir l'espace restant ?", options: ["Spacer", "Expanded", "Flexible", "FillBox"], a: "Expanded", hint: "Utilisé dans Column ou Row pour occuper 100% de l'espace libre." },
  { id: 33, category: "Advanced", q: "Quel est le moteur de rendu graphique utilisé par Flutter ?", options: ["WebKit", "Blink", "Impeller (ou Skia)", "Unity Engine"], a: "Impeller (ou Skia)", hint: "C'est ce qui rend Flutter indépendant des composants natifs du système." },
  { id: 34, category: "Advanced", q: "Comment s'appelle le dépôt officiel de packages Flutter ?", options: ["npm", "pub.dev", "NuGet", "Crates"], a: "pub.dev", hint: "Vous y trouverez http, provider, shared_preferences, etc." },
  { id: 35, category: "Advanced", q: "Quel widget utiliser pour faire défiler un contenu simple ?", options: ["ListView", "SingleChildScrollView", "Column", "ScrollLayer"], a: "SingleChildScrollView", hint: "Idéal pour une page de profil ou de réglages." },
  { id: 36, category: "Advanced", q: "Que fait 'flutter doctor' ?", options: ["Corrige les bugs", "Analyse l'installation et les outils manquants", "Optimise le code", "Soumet l'app au store"], a: "Analyse l'installation et les outils manquants", hint: "À lancer si votre simulateur ne s'affiche pas." },
  { id: 37, category: "Advanced", q: "Dans une Row, quel est l'axe 'Main' ?", options: ["Vertical", "Horizontal", "Z-Axis", "Diagonal"], a: "Horizontal", hint: "L'axe principal suit le sens de lecture du widget." },
  { id: 38, category: "Advanced", q: "Comment ajouter une ombre portée à un Container ?", options: ["shadow: true", "decoration: BoxDecoration(boxShadow: [...])", "elevation: 5", "filter: blur"], a: "decoration: BoxDecoration(boxShadow: [...])", hint: "Nécessite l'utilisation de la classe BoxDecoration." },
  { id: 39, category: "Advanced", q: "Quelle commande met à jour les packages du projet ?", options: ["flutter update", "flutter pub get", "npm install", "pub install"], a: "flutter pub get", hint: "Synchronise votre fichier YAML avec les packages téléchargés." },
  { id: 40, category: "Advanced", q: "Peut-on utiliser Flutter pour créer des sites Web ?", options: ["Oui", "Non", "Seulement sur Safari", "Seulement via Firebase"], a: "Oui", hint: "Flutter est multiplateforme : iOS, Android, Web et Desktop." },
  { id: 41, category: "Advanced", q: "Quel widget permet de créer des bords arrondis ?", options: ["Border", "ClipRRect", "Corner", "RoundedBox"], a: "ClipRRect", hint: "Clip-Rounded-Rectangle." },
  { id: 42, category: "Advanced", q: "Quelle méthode est appelée une seule fois à la création d'un State ?", options: ["build()", "initState()", "dispose()", "setState()"], a: "initState()", hint: "Parfait pour initialiser des variables ou écouter des APIs." },
  { id: 43, category: "Advanced", q: "Quelle méthode est appelée quand un widget est détruit ?", options: ["kill()", "remove()", "dispose()", "finish()"], a: "dispose()", hint: "Pour fermer les contrôleurs et éviter les fuites de mémoire." },
  { id: 44, category: "Advanced", q: "Que permet le widget 'AspectRatio' ?", options: ["Changer la couleur", "Forcer un ratio (ex: 16/9)", "Modifier le texte", "Augmenter la vitesse"], a: "Forcer un ratio (ex: 16/9)", hint: "Très utile pour les vidéos ou les photos." },
  { id: 45, category: "Advanced", q: "Quel widget affiche une barre de chargement circulaire ?", options: ["ProgressBar", "CircularProgressIndicator", "LoadingCircle", "Spinner"], a: "CircularProgressIndicator", hint: "Le widget Material standard pour l'attente." },
  { id: 46, category: "Advanced", q: "Comment définir une constante globale en Dart ?", options: ["const MY_VAR = ...", "final MY_VAR = ...", "static MY_VAR = ...", "Toutes les réponses"], a: "const MY_VAR = ...", hint: "Une valeur 'const' est déterminée à la compilation." },
  { id: 47, category: "Advanced", q: "Quel est le rôle du 'Navigator' ?", options: ["Gérer l'accès GPS", "Gérer la pile d'écrans (routage)", "Chercher des fichiers", "Se connecter au Wifi"], a: "Gérer la pile d'écrans (routage)", hint: "Il fonctionne comme une 'Stack' LIFO (Last In First Out)." },
  { id: 48, category: "Advanced", q: "Que fait le widget 'Opacity' ?", options: ["Change le contraste", "Rend un widget transparent", "Modifie la taille", "Change la police"], a: "Rend un widget transparent", hint: "Prend une valeur double entre 0.0 and 1.0." },
  { id: 49, category: "Advanced", q: "Peut-on compiler une app Flutter pour Windows ?", options: ["Oui", "Non", "Seulement sur Mac", "Bientôt"], a: "Oui", hint: "Le support Desktop est stable depuis plusieurs versions." },
  { id: 50, category: "Advanced", q: "Quel widget affiche un message temporaire en bas d'écran ?", options: ["Alert", "Dialog", "SnackBar", "Toast"], a: "SnackBar", hint: "Appelé via ScaffoldMessenger.of(context).showSnackBar()." },
];

export default function MasterFlutterApp() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [visibleHint, setVisibleHint] = useState<number | null>(null);

  const score = quizData.filter(item => answers[item.id] === item.a).length;

  return (
    <div className="min-h-screen bg-slate-50 pb-40 font-sans text-slate-900">
      {/* --- RESUMÉ / STUDY GUIDE --- */}
      <section className="bg-indigo-900 text-white py-16 px-6 shadow-2xl">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-sky-400 mb-8 uppercase tracking-tighter italic">Flutter 2026 : Master Exam Prep</h1>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20">
              <h2 className="text-xl font-bold text-sky-300 mb-4 underline">Points Clés du Test Teacher :</h2>
              <ul className="text-sm space-y-3">
                <li>💡 <strong className="text-white">MainAxisAlignment:</strong> Vertical dans une Column.</li>
                <li>💡 <strong className="text-white">LayoutBuilder:</strong> Taille du parent (pas de l'écran).</li>
                <li>💡 <strong className="text-white">pubspec.yaml:</strong> Déclarer assets/packages.</li>
                <li>💡 <strong className="text-white">BoxFit.cover:</strong> Remplir l'espace sans déformer.</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white border-l-4 border-sky-400 pl-4">Résumé du Cours</h2>
              <p className="text-sm text-slate-300">Flutter est un toolkit <strong>Multi-Plateforme</strong>. Chaque élément visuel est un <strong>Widget</strong>. Les données asynchrones (cloud/API) se gèrent avec des <strong>Futures</strong> et <strong>FutureBuilder</strong>. Pour la performance, utilisez <strong>const</strong> et <strong>ListView.builder</strong>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE QUIZ --- */}
      <div className="max-w-4xl mx-auto py-16 px-4">
        {quizData.map((item, index) => (
          <div key={item.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 group mb-10 transition-all hover:border-indigo-200">
            <div className="flex items-start gap-6 mb-8">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mb-1">{item.category}</span>
                <div className="bg-slate-800 text-white w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg group-hover:bg-indigo-600 transition-colors">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-2xl text-slate-800 leading-tight mb-2">{item.q}</h3>
                <button 
                  onClick={() => setVisibleHint(visibleHint === item.id ? null : item.id)} 
                  className="text-xs font-bold text-indigo-500 uppercase tracking-widest"
                >
                  {visibleHint === item.id ? "Cacher l'indice" : "💡 Voir l'indice"}
                </button>
                {visibleHint === item.id && (
                  <div className="mt-4 p-4 bg-indigo-50 rounded-2xl text-indigo-900 text-sm italic border-l-4 border-indigo-400">
                    {item.hint}
                  </div>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {item.options.map(opt => {
                let styles = "p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 font-bold ";
                if (submitted) {
                  if (opt === item.a) styles += "bg-green-100 border-green-500 text-green-900 ring-4 ring-green-50 scale-[1.02] z-10";
                  else if (answers[item.id] === opt) styles += "bg-red-50 border-red-300 text-red-700 opacity-60";
                  else styles += "border-slate-50 text-slate-200";
                } else {
                  styles += answers[item.id] === opt 
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-100 -translate-y-1" 
                    : "bg-white border-slate-100 hover:border-indigo-100 text-slate-600";
                }
                return (
                  <label key={opt} className={styles}>
                    <input 
                      type="radio" 
                      className="hidden" 
                      disabled={submitted} 
                      onChange={() => setAnswers({...answers, [item.id]: opt})} 
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* --- STICKY SCOREBOARD --- */}
      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-slate-200 p-8 flex justify-between items-center px-10 md:px-32 z-50">
        <div>
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Score Global</h4>
          <p className="text-4xl font-black text-slate-900">
            {submitted ? score : Object.keys(answers).length} <span className="text-slate-300">/ 50</span>
          </p>
        </div>
        <button 
          onClick={() => submitted ? window.location.reload() : setSubmitted(true)} 
          className="bg-indigo-600 text-white px-16 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200"
        >
          {submitted ? "Recommencer" : "Valider le Test"}
        </button>
      </div>
    </div>
  );
}