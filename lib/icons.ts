// The picture for each step of the diagrams. One line per topic, one name per step.
// Key: chapter, then the first words of the topic. The build checks that the number of names matches.
const raw = `
0 What AI machine|brain chart network sparkles
0 A short|lightbulb scroll rewind image blocks chat
0 What AI does|thumbsup thumbsdown
0 Why a|help puzzle pen alert
0 Writing|chat target users ruler list
0 Checking|search file scale lock doctor
1 Using|file filter hash check
1 Virtual|box box
1 Jupyter|play plus alert refresh
1 Editor|alert eye search pause wrench
1 How|clock book sigma list
1 Modern|folder plus lock refresh
1 First|laptop folder file code
2 Python|repeat help print forward
2 Functions|login help gears logout
2 Object|shapes paw heart
2 Comp|database stream
2 Reading|table folderopen rows swap braces
2 Pandas|table filter split calculator merge
2 Matplotlib|chart bar scatter line
2 Variables|help tag search print
2 Dictionaries|list book users
3 Project|book globe brain database check
3 Type|pen shield wand search
3 Automated|bug test wrench checks
3 Methodical|repeat minimize lightbulb test
3 Reading|book pointer test history pen
3 Databases|table merge filter group filter sort
3 HTTP|globe send server check monitor
3 Basic|zap palette blocks
3 Managing|shield alert
3 Continuous|send sparkles download test gate
3 Programming|target bot eye test
4 Vectors, m|hash list table image layers
5 Collecting|target database scale users tag
5 Data cleaning|trash tag copy alert plus
5 Outliers|bug star
5 Feature|table calendar calculator clock
5 Encoding|shapes ruler
5 Normalisation|users alert ruler scale lock
5 Exploratory|eye hash chart help
5 Data leak|target table star search doctor
5 Labelling|book tag scale users
5 Synthetic|globe brain copy refresh
5 Licences|help users pointer scale trash
6 What|tag group gamepad
6 Recommend|user users list calculator film
6 The scikit|split layers brain sparkles check
6 Correlation|line alert sun test check
7 Experiment|code database settings dice laptop checks
7 AdamW|compass gears minimize sparkles
8 Frameworks|pen fire zap chip
8 Tensors|hash calculator calculator sigma rewind
8 The complete|eraser brain ruler rewind wrench
8 Saving|brain save alert upload play
8 Training|cpu send chip clock
9 CNNs|grid minimize texture eye paw
9 Transfer|sparkles wrench snow snow
9 LSTM|eraser pen eye forward
9 GAN|brush eye search brush
9 Self|camera copy magnet expand group
9 Multimodal|image chat layers eye check
9 Audio|mic chart brain chat
10 Text|chat split scissors book
10 Transformer|chart repeat brain eye hash split
10 BERT|eye pen swap
10 NLP|tag globe minimize help
10 Pre|hash ruler eye plus ruler gate plus
11 Datasets|book lock copy star globe
11 Supervised|help list brain check
11 Instruction|book sparkles
11 RLHF|users zap
11 Prompt|pen test eye wrench
11 Evaluation|trophy test scale check
11 Hallucinations|user code help calculator book
11 Dedup|copy scissors fingerprint scale trash
11 Reasoning|help alert test wrench check
11 Reinforcement|calculator copy check scale line
11 Distillation|school chart lightbulb user minimize
11 Advanced|check search group merge scissors
11 Speculative|zap brain check wrench rocket
11 Open|cloud server laptop
12 Why|eye chart
12 Building|bug hand alert mountain users
12 Automatic|braces check check check zap
12 Human|help list
12 LLM|chat gavel swap scale check
12 Evaluating RAG|alert search wrench brain
12 Regression|pen play alert gate
12 Online|split clock chart shield scale
13 Fixed|bot route workflow file pen
13 Designing|help check
13 Structured|chat braces code check save
13 Short|laptop database
13 Model|monitor plug server calendar plug
13 Agents|code play eye wrench
13 Multi|user bot file merge coins
13 Permissions|ban hand pen search
13 Prompt|chat alert help shield lock
13 User|clock help undo
14 Agent|eye pointer globe star
14 Markov|image film
14 Monte|flag route
14 Policy|user globe gavel plus line
14 Environments|refresh swap forward flag
14 Applications|gamepad bot line
14 Reward|home pen bot repeat alert
14 Model|flag globe brain play alert
14 The link|gamepad chat
15 Defining|cloud users swap target shield
15 Choosing the|table image chat book
15 Debugging|eye calculator copy ban plus
15 Iteration|eye lightbulb wrench ruler
15 Guided|image network chat pen
15 Using|search book test lock rocket
15 Research|help target test file dice
15 When|ruler shield database user rocket
15 Organising|flag scale ban forward
16 Exporting|fire network file scale rocket
16 APIs|send shield brain check
16 Docker|code book snake box
16 Cloud|cloud zap server monitor workflow
16 Data|alert brain code database search
16 Testing|equal line
16 Integration|phone server brain shield monitor
16 Authentication|power coins calendar clock lock
16 Gradual|eye user users alert undo
16 Models|monitor server
17 Privacy|table users merge fingerprint
17 Robustness|image compass grid alert
17 LLM|eye hand shield lock chat
17 AI|heart pen brain alert help
17 Copyright|database brain file
17 Regulation|ban alert eye check
17 Impact|bot user
17 Deepfakes|phone hand search lock alert
17 Dependence|school copy
17 Red|user zap file wrench
18 Advanced|line compass
18 Hardware|zap chip server laptop
18 Mechanistic|chat eye search copy power
18 AI|star doctor search scale
18 Distributed|copy split grid layers
18 World|eye lightbulb hand scale
18 Research|lightbulb scale scissors pen
19 Finding imp|eye alert repeat users zap
19 Talking|chat eye
19 Developing|star wrench blocks scale
19 Reducing|cloud alert minimize users
19 Fast|brush users lightbulb trash
19 Choosing|mountain settings folderopen search chat
19 What|brain copy palette users heart
19 Design|eye check
19 Publishing|send chat users wrench
19 Finding coll|globe hand calendar chat heart
19 Persistence|rocket mountain list calendar compass`;
const clean = (s: string) => s.replace(/[^a-zA-Z0-9 ]/g, "").toLowerCase();
const rows = raw.trim().split("\n").map((l) => { const [k, v] = l.split("|"), i = k.indexOf(" "); return { n: +k.slice(0, i), start: clean(k.slice(i + 1)), names: v.split(" ") }; });
export function iconsFor(chapter: number, title: string, count: number) {
  const r = rows.filter((x) => x.n === chapter && clean(title).startsWith(x.start)).sort((a, b) => b.start.length - a.start.length)[0];
  if (!r || r.names.length !== count) throw new Error(`Chapter ${chapter}, "${title}": ${count} icons needed, found ${r?.names.length ?? 0}`);
  return r.names;
}
