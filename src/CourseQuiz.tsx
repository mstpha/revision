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

// --- Data: 50 Questions covering the 10-hour course ---
const quizData: QuizItem[] = [
  // SECTION 1: FUNDAMENTALS & SETUP (1-10)
  { id: 1, category: "Fundamentals", q: "What is the primary benefit of the 'Product Engineer' mindset?", options: ["Writing more code", "Solving business problems with technology", "Focusing only on UI", "Avoiding meetings"], a: "Solving business problems with technology", hint: "Adrian emphasizes that coding is just a tool to build a product." },
  { id: 2, category: "Fundamentals", q: "Which framework is used to manage universal native modules and routing?", options: ["React Web", "Expo", "Native Scripts", "Flutter"], a: "Expo", hint: "It acts as the 'operating system' for your React Native app." },
  { id: 3, category: "Fundamentals", q: "How much React logic carries over from Web to Native?", options: ["25%", "50%", "75%", "100%"], a: "75%", hint: "Hooks and state management are identical; only the UI components change." },
  { id: 4, category: "Fundamentals", q: "Which component replaces the <div> tag in React Native?", options: ["<Section>", "<Block>", "<View>", "<Container>"], a: "<View>", hint: "Think of this as the basic layout building block." },
  { id: 5, category: "Fundamentals", q: "Which component is used for displaying text instead of <p> or <h1>?", options: ["<Label>", "<Text>", "<Span>", "<Typography>"], a: "<Text>", hint: "You cannot put strings directly inside a View; they must be wrapped in this." },
  { id: 6, category: "Fundamentals", q: "What tool allows for Tailwind CSS styling in mobile apps?", options: ["Styled Components", "Nativewind", "Sass", "Bootstrap"], a: "Nativewind", hint: "It brings the utility-first CSS workflow to React Native." },
  { id: 7, category: "Fundamentals", q: "What is the modern standard for routing in Expo?", options: ["React Navigation", "File-based routing (Expo Router)", "Redux Routing", "Manual URL parsing"], a: "File-based routing (Expo Router)", hint: "The directory structure in /app defines your screens." },
  { id: 8, category: "Fundamentals", q: "What does the 'SafeAreaView' component prevent?", options: ["App crashes", "Content being hidden by notches/bars", "Data loss", "Battery drain"], a: "Content being hidden by notches/bars", hint: "It handles the physical 'unsafe' areas of modern phone screens." },
  { id: 9, category: "Fundamentals", q: "Which prop is used for touch events in React Native?", options: ["onClick", "onPress", "onTap", "onSelect"], a: "onPress", hint: "Mobile interactions are 'presses', not 'clicks'." },
  { id: 10, category: "Fundamentals", q: "How do you define a dynamic route (like an ID) in Expo Router?", options: ["id.tsx", "[id].tsx", "{id}.tsx", ":id.tsx"], a: "[id].tsx", hint: "This follows the same pattern as Next.js." },

  // SECTION 2: THE MOVIE APP (11-20)
  { id: 11, category: "Movie App", q: "Which API is used to fetch the movie data?", options: ["IMDB API", "TMDB API", "Google Movies", "Netflix API"], a: "TMDB API", hint: "It's the most popular free/open movie database for devs." },
  { id: 12, category: "Movie App", q: "Why use <FlatList> over <ScrollView> for a long movie list?", options: ["Better styling", "It renders only visible items (performance)", "Easier to code", "It has more colors"], a: "It renders only visible items (performance)", hint: "FlatList is 'lazy' and saves memory." },
  { id: 13, category: "Movie App", q: "What prop in FlatList is mandatory for list performance?", options: ["itemData", "renderItem", "keyExtractor", "listHeader"], a: "keyExtractor", hint: "It helps React identify which items have changed or moved." },
  { id: 14, category: "Movie App", q: "How do you create a horizontal list in a FlatList?", options: ["flexDirection: row", "horizontal={true}", "row={true}", "layout='horizontal'"], a: "horizontal={true}", hint: "This is a built-in prop of the FlatList component." },
  { id: 15, category: "Movie App", q: "What is the purpose of a 'Loading' state during fetching?", options: ["To slow down the app", "To improve UX and show data is coming", "To save battery", "To check the internet"], a: "To improve UX and show data is coming", hint: "Showing a spinner prevents the user from thinking the app froze." },
  { id: 16, category: "Movie App", q: "In Expo, where do you put assets like local images?", options: ["/src", "/app", "/assets", "/public"], a: "/assets", hint: "This is the standard folder for static files in the Expo ecosystem." },
  { id: 17, category: "Movie App", q: "Which hook is used to access route parameters like a movie ID?", options: ["useParams", "useLocalSearchParams", "useRoute", "useID"], a: "useLocalSearchParams", hint: "This is specific to Expo Router for reading URL variables." },
  { id: 18, category: "Movie App", q: "What is a 'Bento Grid' in UI terms?", options: ["A list of items", "A layout of varied rectangle sizes", "A circular menu", "A navigation bar"], a: "A layout of varied rectangle sizes", hint: "It's a popular modern design style seen in the course." },
  { id: 19, category: "Movie App", q: "How do you display a network image in React Native?", options: ["src={url}", "source={{ uri: url }}", "source={url}", "href={url}"], a: "source={{ uri: url }}", hint: "Network images require an object with a 'uri' key." },
  { id: 20, category: "Movie App", q: "What is the use of 'LinearGradient' in movie posters?", options: ["Adding color", "Fading content over the image", "Sharpening the image", "Removing the image"], a: "Fading content over the image", hint: "It makes white text readable over bright movie posters." },

  // SECTION 3: REAL ESTATE APP & APPWRITE (21-30)
  { id: 21, category: "Real Estate", q: "What is Appwrite used for in the course?", options: ["Frontend design", "Backend-as-a-Service", "Compiler", "Testing framework"], a: "Backend-as-a-Service", hint: "It handles your DB, Auth, and Storage so you don't need a custom Node server." },
  { id: 22, category: "Real Estate", q: "Which Auth provider is integrated for the Real Estate app?", options: ["Facebook", "GitHub", "Google", "Apple"], a: "Google", hint: "OAuth is used to make sign-up seamless for users." },
  { id: 23, category: "Real Estate", q: "What type of database does Appwrite use?", options: ["SQL", "NoSQL (Documents)", "Excel", "Blockchain"], a: "NoSQL (Documents)", hint: "Data is stored in Collections and Documents." },
  { id: 24, category: "Real Estate", q: "Which library is used for fetching and caching server state?", options: ["Axios", "Tanstack Query (React Query)", "Zustand", "Fetch API"], a: "Tanstack Query (React Query)", hint: "It handles caching so data doesn't re-load every time you change screens." },
  { id: 25, category: "Real Estate", q: "What is a 'Storage Bucket' used for?", options: ["Storing text", "Storing files and images", "Caching code", "User sessions"], a: "Storing files and images", hint: "Property photos are uploaded here." },
  { id: 26, category: "Real Estate", q: "What is the purpose of 'useQuery'?", options: ["To update local state", "To fetch and cache data from an API", "To style components", "To navigate"], a: "To fetch and cache data from an API", hint: "It's the primary hook of React Query." },
  { id: 27, category: "Real Estate", q: "How do you handle 'Pull to Refresh' in a list?", options: ["onRefresh prop", "RefreshControl component", "manual button", "swipe up"], a: "RefreshControl component", hint: "This is a sub-component used inside ScrollView or FlatList." },
  { id: 28, category: "Real Estate", q: "What are 'Appwrite Functions'?", options: ["CSS functions", "Serverless code executed on the backend", "Math helpers", "UI components"], a: "Serverless code executed on the backend", hint: "They allow for server-side logic without a full server." },
  { id: 29, category: "Real Estate", q: "Why use 'Zod' for form validation?", options: ["It's faster", "Schema-based type safety", "It adds animations", "It handles CSS"], a: "Schema-based type safety", hint: "It ensures the data entered matches the required format." },
  { id: 30, category: "Real Estate", q: "What does 'Infinite Scrolling' achieve?", options: ["Stops the app", "Loads more data as you scroll down", "Clears the cache", "Rotates the screen"], a: "Loads more data as you scroll down", hint: "Essential for social media or listing apps." },

  // SECTION 4: FOOD DELIVERY & ZUSTAND (31-40)
  { id: 31, category: "Food Delivery", q: "What is Zustand used for in the Food Delivery app?", options: ["Global state (The Cart)", "Database storage", "API Routing", "UI Styling"], a: "Global state (The Cart)", hint: "It keeps track of items added to the basket across different screens." },
  { id: 32, category: "Food Delivery", q: "What is the main advantage of Zustand over Redux?", options: ["More complex", "Simpler, hook-based API", "Older technology", "Official React tool"], a: "Simpler, hook-based API", hint: "It requires much less 'boilerplate' code." },
  { id: 33, category: "Food Delivery", q: "Which navigation pattern combines Tab and Stack navigation?", options: ["Linear Navigation", "Nested Navigation", "Flat Navigation", "Circular Navigation"], a: "Nested Navigation", hint: "Placing a Stack inside a Tab (or vice versa)." },
  { id: 34, category: "Food Delivery", q: "What is 'Sentry' used for?", options: ["Video playback", "Real-time error and crash tracking", "Payment processing", "Database indexing"], a: "Real-time error and crash tracking", hint: "It alerts you when the app crashes on a user's phone." },
  { id: 35, category: "Food Delivery", q: "How do you access a Zustand store hook?", options: ["useStore()", "useCart() (custom hook)", "getStore()", "redux.get()"], a: "useCart() (custom hook)", hint: "You create a hook that components call to read/write state." },
  { id: 36, category: "Food Delivery", q: "What is 'Nested Routing' in Expo Router?", options: ["Routing inside folders", "Using _layout.tsx files", "Hidden routes", "Routing without IDs"], a: "Using _layout.tsx files", hint: "The _layout file wraps all screens in that folder." },
  { id: 37, category: "Food Delivery", q: "How do you handle complex cart logic like 'Total Price'?", options: ["Calculate in every component", "Derived state in the Zustand store", "Save to DB every time", "Ask the user"], a: "Derived state in the Zustand store", hint: "The store should handle the math so components stay clean." },
  { id: 38, category: "Food Delivery", q: "What is the purpose of 'Modal' navigation?", options: ["To delete data", "To present a screen that slides from the bottom", "To change the theme", "To exit the app"], a: "To present a screen that slides from the bottom", hint: "Commonly used for filters or small detail views." },
  { id: 39, category: "Food Delivery", q: "Which component is used for the floating 'View Cart' button?", options: ["<View>", "<TouchableOpacity> with absolute positioning", "<FixedView>", "<Modal>"], a: "<TouchableOpacity> with absolute positioning", hint: "Absolute positioning places it 'on top' of the screen content." },
  { id: 40, category: "Food Delivery", q: "What are 'Native Modules'?", options: ["Web components", "Code that bridges JS to iOS/Android native code", "Node.js packages", "CSS modules"], a: "Code that bridges JS to iOS/Android native code", hint: "Expo handles most of these for you automatically." },

  // SECTION 5: DEPLOYMENT & SUCCESS (41-50)
  { id: 41, category: "Deployment", q: "What does 'EAS' stand for in the Expo ecosystem?", options: ["Easy App Solution", "Expo Application Services", "Extended App Security", "Engineered App System"], a: "Expo Application Services", hint: "The cloud services for building and submitting apps." },
  { id: 42, category: "Deployment", q: "How do you build a production .apk or .ipa file?", options: ["npm build", "eas build", "expo run", "native-build"], a: "eas build", hint: "This triggers a cloud build on Expo servers." },
  { id: 43, category: "Deployment", q: "What are 'Over-the-Air' (OTA) updates?", options: ["Bluetooth updates", "Fixing code without App Store review", "Wireless charging", "Satellite internet"], a: "Fixing code without App Store review", hint: "You can push a bug fix instantly using 'eas update'." },
  { id: 44, category: "Deployment", q: "What is the 'app.json' file used for?", options: ["Storing user data", "Global app configuration (icon, splash, name)", "Database queries", "CSS styling"], a: "Global app configuration (icon, splash, name)", hint: "The 'source of truth' for app-wide settings." },
  { id: 45, category: "Deployment", q: "What is the 'Bundle Identifier'?", options: ["The app's name", "A unique string (e.g., com.adem.revision)", "The version number", "The developer's name"], a: "A unique string (e.g., com.adem.revision)", hint: "Apple and Google use this to identify your app uniquely." },
  { id: 46, category: "Deployment", q: "Which service allows you to test apps on real devices easily?", options: ["Expo Go", "Safari", "Xcode", "Android Studio"], a: "Expo Go", hint: "Just scan the QR code to run your code on your phone." },
  { id: 47, category: "Deployment", q: "What is 'App Store Optimization' (ASO)?", options: ["Coding faster", "Improving app visibility in stores", "Optimizing image size", "Writing documentation"], a: "Improving app visibility in stores", hint: "It's like SEO but for the App Store." },
  { id: 48, category: "Deployment", q: "How do you monetize your app as taught in the course?", options: ["Asking for donations", "In-app purchases or Subscriptions", "Selling user data", "Charging for downloads"], a: "In-app purchases or Subscriptions", hint: "Recurring revenue is the goal for modern apps." },
  { id: 49, category: "Deployment", q: "What is a 'Splash Screen'?", options: ["A screen for deleting data", "The initial screen shown while the app loads", "A settings menu", "A crash report"], a: "The initial screen shown while the app loads", hint: "Usually shows your logo for 1-2 seconds." },
  { id: 50, category: "Deployment", q: "What is the 'Final Boss' of app development according to the video?", options: ["Writing the code", "Actually launching and marketing to users", "Learning TypeScript", "Setting up VS Code"], a: "Actually launching and marketing to users", hint: "Building is only half the battle; people need to use it!" },
];

export default function MasterPortal() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [visibleHint, setVisibleHint] = useState<number | null>(null);

  const score = quizData.filter(item => answers[item.id] === item.a).length;

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      {/* --- TEXT RESUMÉ SECTION --- */}
      <section className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-cyan-400 mb-8 uppercase tracking-tighter italic">Course Study Guide</h1>
          
          <div className="grid md:grid-cols-2 gap-10 text-slate-300 leading-relaxed">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white border-l-4 border-cyan-500 pl-4">The Tech Stack</h2>
              <p>The course focuses on the <strong>Product Engineer</strong> path—using high-leverage tools to build fast. <strong>Expo</strong> is the core framework, providing file-based routing and native module access. <strong>Nativewind</strong> handles styling via Tailwind classes, and <strong>Appwrite</strong> acts as the Backend-as-a-Service (Auth, DB, Storage).</p>
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">The Projects</h2>
              <ul className="space-y-2">
                <li>🎬 <span className="text-white font-bold">Movie App:</span> Performance, FlatLists, and TMDB API.</li>
                <li>🏠 <span className="text-white font-bold">Real Estate:</span> Google Auth, Tanstack Query, and NoSQL.</li>
                <li>🍔 <span className="text-white font-bold">Food App:</span> Zustand Global State & Sentry Crash Reporting.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- QUIZ SECTION --- */}
      <div className="max-w-4xl mx-auto py-16 px-4">
        <header className="mb-16 text-center">
            <h2 className="text-4xl font-black text-slate-800 uppercase italic">The 50-Question Master Exam</h2>
            <div className="h-2 w-32 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
        </header>

        <div className="space-y-12">
          {quizData.map((item, index) => (
            <div key={item.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100 transition-all hover:border-cyan-200 group">
              <div className="flex items-start gap-5 mb-8">
                <div className="flex flex-col items-center">
                    <span className="bg-slate-100 text-slate-400 text-[10px] font-black uppercase mb-1">{item.category}</span>
                    <span className="bg-slate-800 text-white w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg shadow-lg group-hover:bg-cyan-600 transition-colors">
                    {index + 1}
                    </span>
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-2xl text-slate-800 leading-tight mb-3">{item.q}</h3>
                    <button 
                        onClick={() => setVisibleHint(visibleHint === item.id ? null : item.id)}
                        className="text-xs font-black text-cyan-500 uppercase tracking-widest hover:text-cyan-700"
                    >
                        {visibleHint === item.id ? "Close" : "💡 Get Hint"}
                    </button>
                    {visibleHint === item.id && (
                        <div className="mt-4 p-4 bg-slate-50 rounded-2xl text-slate-600 text-sm border border-slate-100 italic font-medium leading-relaxed">
                            {item.hint}
                        </div>
                    )}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {item.options.map(opt => {
                  let styles = "p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 font-medium ";
                  
                  if (submitted) {
                    if (opt === item.a) styles += "bg-green-100 border-green-500 text-green-900 ring-4 ring-green-50 scale-[1.02] z-10";
                    else if (answers[item.id] === opt) styles += "bg-red-50 border-red-300 text-red-700 opacity-60";
                    else styles += "border-slate-50 text-slate-300";
                  } else {
                    styles += answers[item.id] === opt 
                        ? "bg-cyan-500 border-cyan-500 text-white shadow-lg shadow-cyan-200 -translate-y-1" 
                        : "bg-white border-slate-100 hover:border-slate-300 text-slate-600";
                  }

                  return (
                    <label key={opt} className={styles}>
                      <input 
                        type="radio" 
                        className="hidden"
                        disabled={submitted}
                        onChange={() => setAnswers({...answers, [item.id]: opt})}
                        checked={answers[item.id] === opt}
                      />
                      {opt}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- STICKY HUD --- */}
      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-slate-200 p-8 flex justify-between items-center px-10 md:px-32 z-50">
        <div>
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Exam Standing</h4>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-slate-900">
                {submitted ? score : Object.keys(answers).length}
            </span>
            <span className="text-slate-400 font-bold">/ 50</span>
          </div>
        </div>
        
        <button 
          onClick={() => submitted ? window.location.reload() : setSubmitted(true)}
          className="bg-slate-900 text-white px-16 py-5 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-cyan-600 transition-all active:scale-95 shadow-2xl shadow-slate-300"
        >
          {submitted ? "Restart" : "Grade 50 Questions"}
        </button>
      </div>
    </div>
  );
}