import { SlideData } from './types';
import flutterLogo from './assets/images/flutter_icon_130936.webp';

export const slides: SlideData[] = [
    // Slide 1: Title
    {
        id: 0,
        type: 'title',
        title: 'Flutter Learning and Application Implementation Race',
        subtitle: 'Building Structured, Dynamic, and Scalable Apps',
        content: 'Speaker: Abdul Azizi\nGoal: Understand basics, Widgets, Provider, API, and Clean Architecture.',
        image: flutterLogo
    },
    // Slide 2: Agenda
    {
        id: 1,
        type: 'content',
        title: 'Workshop Agenda',
        content: 'Core roadmap to master modern Flutter development.',
    },
    // Part 1
    {
        id: 2,
        type: 'section',
        section: 'Part 1',
        title: 'Introduction to Flutter',
    },
    {
        id: 3,
        type: 'content',
        title: 'What is Flutter?',
        content: [
            'Open-source UI toolkit created by Google.',
            'Supports Android, iOS, Web, and Desktop from one codebase.',
            'Language: Dart.',
            'Focus: Fast development, beautiful UI, and high performance.'
        ],
        image: flutterLogo
    },
    {
        id: 4,
        type: 'content',
        title: 'Why Choose Flutter?',
        content: 'The four pillars of Flutter excellence.',
    },
    // Part 2
    {
        id: 5,
        type: 'section',
        section: 'Part 2',
        title: 'Flutter Basics: Widgets',
    },
    {
        id: 6,
        type: 'diagram',
        title: 'Everything is a Widget',
        content: 'UI components are like LEGO blocks combined to build the Widget Tree.',
    },
    {
        id: 7,
        type: 'content',
        title: 'Two Main Widget Types',
        content: [
            'StatelessWidget – Static UI (doesn\'t change after built).',
            'StatefulWidget – Dynamic UI (updates when state changes).'
        ]
    },
    {
        id: 8,
        type: 'code',
        title: 'StatelessWidget (Static)',
        code: `class MyLabel extends StatelessWidget {
  final String text;
  const MyLabel({super.key, required this.text});

  @override
  Widget build(BuildContext context) {
    return Text(text, style: TextStyle(fontSize: 18));
  }
}`
    },
    {
        id: 9,
        type: 'content',
        title: 'StatefulWidget (Dynamic)',
        content: 'Has state (data that can change). Re-renders when setState() is called.'
    },
    {
        id: 10,
        type: 'code',
        title: 'How StatefulWidget Works',
        code: `class CounterWidget extends StatefulWidget {
  @override
  State<CounterWidget> createState() => _CounterWidgetState();
}

class _CounterWidgetState extends State<CounterWidget> {
  int counter = 0;
  void increment() {
    setState(() => counter++); // Trigger rebuild
  }

  @override
  Widget build(BuildContext context) {
    return Column(children: [
      Text('Counter: $counter'),
      ElevatedButton(onPressed: increment, child: Text('Add')),
    ]);
  }
}`
    },
    // Part 3
    {
        id: 11,
        type: 'section',
        section: 'Part 3',
        title: 'State Management (Provider)',
    },
    {
        id: 12,
        type: 'content',
        title: 'Problem with setState()',
        content: 'Works for local state, but fails at scale. Causes "Prop Drilling" when sharing data globally.'
    },
    {
        id: 13,
        type: 'content',
        title: 'Solution: State Management',
        content: 'Stores data in one place, accessible from anywhere, updates UI automatically.'
    },
    {
        id: 14,
        type: 'content',
        title: 'Provider Core Concepts',
        content: [
            'ChangeNotifier: Holds state and notifies UI.',
            'ChangeNotifierProvider: Makes state available to the tree.',
            'Consumer / context.watch: Reads or listens to changes.'
        ]
    },
    {
        id: 15,
        type: 'code',
        title: 'ChangeNotifier Example',
        code: `class CounterProvider extends ChangeNotifier {
  int _counter = 0;
  int get counter => _counter;

  void increment() {
    _counter++;
    notifyListeners(); // Notify UI
  }
}`
    },
    {
        id: 16,
        type: 'code',
        title: 'Provide State in main.dart',
        code: `void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => CounterProvider(),
      child: MyApp(),
    ),
  );
}`
    },
    {
        id: 17,
        type: 'code',
        title: 'Using Provider in UI',
        code: `// Listen to changes
Text('Counter: \${context.watch<CounterProvider>().counter}');

// Call functions (no rebuild)
ElevatedButton(
  onPressed: () => context.read<CounterProvider>().increment(),
  child: Text('Add'),
)`
    },
    // Part 4
    {
        id: 18,
        type: 'section',
        section: 'Part 4',
        title: 'Fetching Data from API',
    },
    {
        id: 19,
        type: 'content',
        title: 'Why API?',
        content: 'Modern apps need server data: users, products, news, or notifications via HTTP.'
    },
    {
        id: 20,
        type: 'content',
        title: 'async, await, and Future',
        content: [
            'Future<T>: A value that will arrive later.',
            'async: Marks a function as asynchronous.',
            'await: Wait for result without freezing UI.'
        ]
    },
    {
        id: 21,
        type: 'code',
        title: 'Model & API Call Example',
        code: `// API Call
Future<Post> fetchPost() async {
  final response = await http.get(
    Uri.parse('https://api.example.com/posts/1'),
  );

  if (response.statusCode == 200) {
    return Post.fromJson(jsonDecode(response.body));
  } else {
    throw Exception('Failed to load data');
  }
}`
    },
    {
        id: 22,
        type: 'content',
        title: 'Display Data with FutureBuilder',
        content: 'Easily handles Loading, Error, and Success states in your Widget build method.'
    },
    {
        id: 23,
        type: 'code',
        title: 'FutureBuilder Example',
        code: `FutureBuilder<Post>(
  future: fetchPost(),
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return CircularProgressIndicator();
    } else if (snapshot.hasError) {
      return Text('Error');
    } else {
      return Text(snapshot.data!.title);
    }
  },
)`
    },
    // Part 5
    {
        id: 24,
        type: 'section',
        section: 'Part 5',
        title: 'Clean Architecture',
    },
    {
        id: 25,
        type: 'content',
        title: 'The Problem: Messy Code',
        content: 'Mixing UI, Logic, and API makes code hard to read, test, and maintain (Spaghetti Code).'
    },
    {
        id: 26,
        type: 'diagram',
        title: 'Clean Architecture Solution',
        content: 'Inner layers should NOT depend on outer layers. Separate responsibilities clearly.'
    },
    {
        id: 27,
        type: 'content',
        title: '3 Simple Layers in Flutter',
        content: [
            'Presentation: UI Widgets & State Management.',
            'Domain: Pure Logic, Use Cases, Entities (Pure Dart).',
            'Data: API calls, Database, Repository Implementation.'
        ]
    },
    {
        id: 28,
        type: 'code',
        title: 'Data Flow Example',
        code: `// Flow: UI -> Use Case -> Repository -> API
onPressed: () => getUserProfile();`
    },
    {
        id: 29,
        type: 'content',
        title: 'Architecture Benefits',
        content: [
            'Easy to test individual components.',
            'Scalable for large teams.',
            'Easy to replace API or State Management tools.'
        ]
    },
    {
        id: 30,
        type: 'content',
        title: 'Summary',
        content: [
            'Widgets are the core of Flutter UI.',
            'Provider manages app state cleanly.',
            'FutureBuilder handles async data flows.',
            'Clean Architecture keeps code scalable.'
        ]
    },
    {
        id: 31,
        type: 'closing',
        title: 'Thank You!',
        subtitle: 'Questions?',
        content: 'GitHub: aziziabduls\nEmail: aziziabdul95@gmail.com'
    }
];
